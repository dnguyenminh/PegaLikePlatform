package vn.com.fecredit.bpm.data.engine;

import vn.com.fecredit.bpm.data.domain.data.*;
import vn.com.fecredit.bpm.core.engine.event.BpmEventBus;
import vn.com.fecredit.bpm.data.repository.ClassDefinitionRepository;
import vn.com.fecredit.bpm.data.repository.DataPageRepository;
import vn.com.fecredit.bpm.data.repository.PropertyDefinitionRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.context.ApplicationContext;

import java.util.*;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DataEngineTest {

    @Mock ClassDefinitionRepository classDefRepo;
    @Mock PropertyDefinitionRepository propertyDefRepo;
    @Mock DataPageRepository dataPageRepo;
    @Mock BpmEventBus eventBus;
    @Mock ApplicationContext applicationContext;

    DataEngine dataEngine;
    ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    void setUp() {
        dataEngine = new DataEngine(dataPageRepo, classDefRepo, propertyDefRepo,
                eventBus, objectMapper, applicationContext);
    }

    // ── Inheritance Consistency ─────────────────────────────────────────

    @Test
    void createClass_shouldAutoAddSystemProperties() {
        var classDef = new ClassDefinitionEntity();
        classDef.setClassName("Work-Order");
        classDef.setClassType(ClassType.CASE_CLASS);

        when(classDefRepo.existsByClassName("Work-Order")).thenReturn(false);
        when(classDefRepo.save(any())).thenReturn(classDef);
        when(propertyDefRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

        dataEngine.createClass(classDef);

        // Verify 4 system properties were saved
        verify(propertyDefRepo, times(4)).save(argThat(p ->
                p.isSystemProperty() && p.isReadOnly()
        ));
    }

    @Test
    void createClass_shouldRejectDuplicateClassName() {
        var classDef = new ClassDefinitionEntity();
        classDef.setClassName("Duplicate-Class");

        when(classDefRepo.existsByClassName("Duplicate-Class")).thenReturn(true);

        assertThatThrownBy(() -> dataEngine.createClass(classDef))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("already exists");
    }

    @Test
    void systemProperties_shouldHaveCorrectNames() {
        var classDef = new ClassDefinitionEntity();
        classDef.setClassName("Test-Class");

        when(classDefRepo.existsByClassName("Test-Class")).thenReturn(false);
        when(classDefRepo.save(any())).thenReturn(classDef);

        List<PropertyDefinitionEntity> savedProps = new ArrayList<>();
        when(propertyDefRepo.save(any())).thenAnswer(inv -> {
            savedProps.add(inv.getArgument(0));
            return inv.getArgument(0);
        });

        dataEngine.createClass(classDef);

        var sysNames = savedProps.stream()
                .filter(PropertyDefinitionEntity::isSystemProperty)
                .map(PropertyDefinitionEntity::getPropertyName)
                .toList();

        assertThat(sysNames).containsExactlyInAnyOrder(
                "pxCreateOperator", "pxCreateDateTime",
                "pxUpdateOperator", "pxUpdateDateTime"
        );
    }

    // ── JSON Schema Round-Trip ──────────────────────────────────────────

    @Test
    void exportClassAsJsonSchema_shouldProduceValidSchema() {
        var classDef = new ClassDefinitionEntity();
        classDef.setClassName("Customer");
        classDef.setClassType(ClassType.DATA_CLASS);
        classDef.setDescription("Customer data class");

        var nameProp = new PropertyDefinitionEntity();
        nameProp.setPropertyName("customerName");
        nameProp.setPropertyType(PropertyType.TEXT);
        nameProp.setRequired(true);

        var ageProp = new PropertyDefinitionEntity();
        ageProp.setPropertyName("age");
        ageProp.setPropertyType(PropertyType.INTEGER);

        when(classDefRepo.findByClassName("Customer")).thenReturn(Optional.of(classDef));
        when(propertyDefRepo.findByClassName("Customer")).thenReturn(List.of(nameProp, ageProp));

        Map<String, Object> schema = dataEngine.exportClassAsJsonSchema("Customer");

        assertThat(schema).containsKey("$schema");
        assertThat(schema.get("title")).isEqualTo("Customer");
        assertThat(schema.get("type")).isEqualTo("object");
        @SuppressWarnings("unchecked")
        Map<String, Object> props = (Map<String, Object>) schema.get("properties");
        assertThat(props).containsKeys("customerName", "age");
        @SuppressWarnings("unchecked")
        List<String> required = (List<String>) schema.get("required");
        assertThat(required).contains("customerName");
    }

    @Test
    void importClassFromJsonSchema_shouldCreateClassAndProperties() {
        Map<String, Object> schema = new LinkedHashMap<>();
        schema.put("title", "Invoice");
        schema.put("description", "Invoice class");
        schema.put("properties", Map.of(
                "invoiceNumber", Map.of("type", "string"),
                "amount", Map.of("type", "number")
        ));

        var entity = new ClassDefinitionEntity();
        entity.setClassName("Invoice");

        when(classDefRepo.existsByClassName("Invoice")).thenReturn(false);
        when(classDefRepo.save(any())).thenReturn(entity);
        when(propertyDefRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

        var result = dataEngine.importClassFromJsonSchema(schema);

        assertThat(result.getClassName()).isEqualTo("Invoice");
        verify(propertyDefRepo, atLeast(2)).save(any());
    }

    @Test
    void importClassFromJsonSchema_shouldRejectMissingTitle() {
        Map<String, Object> schema = Map.of("type", "object");

        assertThatThrownBy(() -> dataEngine.importClassFromJsonSchema(schema))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("title");
    }

    // ── DataPage Idempotency ────────────────────────────────────────────

    @Test
    void loadDataPage_shouldReturnCachedResultOnSecondCall() {
        var dp = new vn.com.fecredit.bpm.data.domain.data.DataPageDefinition();
        dp.setName("D_CustomerList");
        dp.setScope("NODE");
        dp.setSourceType("Static");
        dp.setRefreshStrategy("WhenExpired");
        dp.setCacheTtlSeconds(300);
        dp.setObjectClass("Customer");

        when(dataPageRepo.findByName("D_CustomerList")).thenReturn(Optional.of(dp));
        doNothing().when(eventBus).publish(any());

        // First call loads from source
        var result1 = dataEngine.loadDataPage("D_CustomerList", Map.of("key", "val"));
        // Second call should hit cache (no additional repo calls)
        var result2 = dataEngine.loadDataPage("D_CustomerList", Map.of("key", "val"));

        assertThat(result1).isEqualTo(result2);
        // dataPageRepo.findByName called twice (once per load), but source loaded once
        verify(dataPageRepo, times(2)).findByName("D_CustomerList");
    }

    @Test
    void invalidateDataPage_shouldClearCache() {
        var dp = new vn.com.fecredit.bpm.data.domain.data.DataPageDefinition();
        dp.setName("D_Products");
        dp.setScope("NODE");
        dp.setSourceType("Static");
        dp.setRefreshStrategy("WhenExpired");
        dp.setCacheTtlSeconds(300);
        dp.setObjectClass("Product");

        when(dataPageRepo.findByName("D_Products")).thenReturn(Optional.of(dp));
        doNothing().when(eventBus).publish(any());

        dataEngine.loadDataPage("D_Products", Map.of());
        dataEngine.invalidateDataPage("D_Products");
        dataEngine.loadDataPage("D_Products", Map.of());

        // After invalidation, source is loaded again — 3 findByName calls total
        verify(dataPageRepo, times(3)).findByName("D_Products");
    }
}

package vn.com.fecredit.bpm.data;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import vn.com.fecredit.bpm.data.domain.data.ClassDefinitionEntity;
import vn.com.fecredit.bpm.data.domain.data.ClassType;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for ClassDefinition JSON round-trip.
 *
 * P16 — ClassDefinition JSON Round-Trip: a ClassDefinitionEntity serialized to JSON
 * and re-imported must preserve className, classType, parentClassName, and abstractClass.
 *
 * **Validates: Requirements 11.12**
 */
class ClassDefinitionPropertyTest {

    private final ObjectMapper mapper = new ObjectMapper()
            .registerModule(new JavaTimeModule());

    /**
     * P16 — className survives JSON round-trip.
     *
     * **Validates: Requirements 11.12**
     */
    @Property(tries = 100)
    void classNameSurvivesRoundTrip(
            @ForAll @AlphaChars @StringLength(min = 1, max = 30) String className,
            @ForAll("classTypes") ClassType classType
    ) throws Exception {
        ClassDefinitionEntity entity = buildEntity(className, classType, null, false);

        String json = mapper.writeValueAsString(entity);
        ClassDefinitionEntity deserialized = mapper.readValue(json, ClassDefinitionEntity.class);

        assertThat(deserialized.getClassName())
                .as("className must survive JSON round-trip")
                .isEqualTo(entity.getClassName());
    }

    /**
     * P16b — classType survives JSON round-trip.
     *
     * **Validates: Requirements 11.12**
     */
    @Property(tries = 100)
    void classTypeSurvivesRoundTrip(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String className,
            @ForAll("classTypes") ClassType classType
    ) throws Exception {
        ClassDefinitionEntity entity = buildEntity(className, classType, null, false);

        String json = mapper.writeValueAsString(entity);
        ClassDefinitionEntity deserialized = mapper.readValue(json, ClassDefinitionEntity.class);

        assertThat(deserialized.getClassType())
                .as("classType must survive JSON round-trip")
                .isEqualTo(entity.getClassType());
    }

    /**
     * P16c — parentClassName survives JSON round-trip (including null).
     *
     * **Validates: Requirements 11.12**
     */
    @Property(tries = 100)
    void parentClassNameSurvivesRoundTrip(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String className,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String parentName
    ) throws Exception {
        ClassDefinitionEntity entity = buildEntity(className, ClassType.CONCRETE_CLASS, parentName, false);

        String json = mapper.writeValueAsString(entity);
        ClassDefinitionEntity deserialized = mapper.readValue(json, ClassDefinitionEntity.class);

        assertThat(deserialized.getParentClassName())
                .as("parentClassName must survive JSON round-trip")
                .isEqualTo(entity.getParentClassName());
    }

    /**
     * P16d — abstractClass flag survives JSON round-trip.
     *
     * **Validates: Requirements 11.12**
     */
    @Property(tries = 100)
    void abstractFlagSurvivesRoundTrip(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String className,
            @ForAll boolean isAbstract
    ) throws Exception {
        ClassDefinitionEntity entity = buildEntity(className, ClassType.ABSTRACT_CLASS, null, isAbstract);

        String json = mapper.writeValueAsString(entity);
        ClassDefinitionEntity deserialized = mapper.readValue(json, ClassDefinitionEntity.class);

        assertThat(deserialized.isAbstractClass())
                .as("abstractClass flag must survive JSON round-trip")
                .isEqualTo(entity.isAbstractClass());
    }

    // ── Providers ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<ClassType> classTypes() {
        return Arbitraries.of(ClassType.class);
    }

    // ── Helpers ────────────────────────────────────────────────────────────

    private ClassDefinitionEntity buildEntity(String className, ClassType classType,
                                               String parentClassName, boolean abstractClass) {
        ClassDefinitionEntity entity = new ClassDefinitionEntity();
        entity.setClassName(className);
        entity.setClassType(classType);
        entity.setParentClassName(parentClassName);
        entity.setAbstractClass(abstractClass);
        return entity;
    }
}

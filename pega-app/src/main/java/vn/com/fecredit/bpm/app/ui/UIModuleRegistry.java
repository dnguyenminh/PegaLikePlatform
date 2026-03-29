package vn.com.fecredit.bpm.app.ui;

import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.core.ui.UIManifest;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.Comparator;
import java.util.List;

/**
 * Registry tổng hợp tất cả UIModule beans từ classpath.
 * Spring tự động inject tất cả beans implement UIModule interface.
 * Không cần config thêm — thêm module mới chỉ cần thêm JAR vào classpath.
 */
@Component
public class UIModuleRegistry {

    private final List<UIModule> modules;

    public UIModuleRegistry(List<UIModule> modules) {
        this.modules = modules.stream()
                .sorted(Comparator.comparingInt(UIModule::order))
                .toList();
    }

    /**
     * Tổng hợp tất cả modules thành UIManifest để serve cho React shell.
     */
    public UIManifest buildManifest() {
        var descriptors = modules.stream()
                .map(this::toDescriptor)
                .toList();

        var allNavItems = modules.stream()
                .flatMap(m -> m.navItems().stream())
                .toList();

        return new UIManifest(descriptors, allNavItems);
    }

    public List<UIModule> getModules() {
        return modules;
    }

    private UIManifest.ModuleDescriptor toDescriptor(UIModule module) {
        return new UIManifest.ModuleDescriptor(
                module.moduleId(),
                module.displayName(),
                module.icon(),
                module.order(),
                module.assetPath(),
                module.entryPoint(),
                module.navItems(),
                module.routes(),
                module.portalType()
        );
    }
}

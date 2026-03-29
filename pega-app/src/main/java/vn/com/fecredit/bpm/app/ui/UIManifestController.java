package vn.com.fecredit.bpm.app.ui;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import vn.com.fecredit.bpm.core.ui.UIManifest;

/**
 * Serve UIManifest cho React shell.
 * Shell gọi endpoint này khi khởi động để biết các modules nào đang có,
 * routes và navItems của chúng.
 */
@RestController
@RequestMapping("/api/ui")
public class UIManifestController {

    private final UIModuleRegistry registry;

    public UIManifestController(UIModuleRegistry registry) {
        this.registry = registry;
    }

    /**
     * Trả về manifest tổng hợp từ tất cả UIModule beans trong classpath.
     * React shell dùng response này để:
     * 1. Render sidebar navigation
     * 2. Đăng ký routes động
     * 3. Lazy-load JS chunk của từng module khi cần
     */
    @GetMapping("/manifest")
    public ResponseEntity<UIManifest> getManifest() {
        return ResponseEntity.ok(registry.buildManifest());
    }
}

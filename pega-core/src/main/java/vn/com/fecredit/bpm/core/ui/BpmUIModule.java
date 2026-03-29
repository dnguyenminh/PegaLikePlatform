package vn.com.fecredit.bpm.core.ui;

import org.springframework.stereotype.Component;

import java.lang.annotation.*;

/**
 * Annotation đánh dấu một class là BPM UI Module.
 * Kết hợp với @Component để Spring tự động phát hiện và inject.
 *
 * Dùng thay cho @Component thuần để dễ phân biệt và có thể
 * dùng làm filter khi scan classpath.
 */
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Documented
@Component
public @interface BpmUIModule {
}

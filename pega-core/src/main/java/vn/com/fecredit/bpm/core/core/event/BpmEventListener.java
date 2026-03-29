package vn.com.fecredit.bpm.core.core.event;

import java.lang.annotation.*;

/**
 * Annotation for BPM event listeners with async, ordering, and SpEL condition support.
 */
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
@Documented
public @interface BpmEventListener {
    boolean async() default true;
    int order() default 0;
    String condition() default "";
}

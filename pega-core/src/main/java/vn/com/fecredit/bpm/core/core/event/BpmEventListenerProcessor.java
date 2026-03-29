package vn.com.fecredit.bpm.core.core.event;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.config.BeanPostProcessor;
import org.springframework.stereotype.Component;

import java.lang.reflect.Method;

/**
 * BeanPostProcessor that scans for {@link BpmEventListener} annotations
 * and registers handlers in {@link EventHandlerRegistry} for monitoring.
 *
 * Design spec §14 — Event handler discovery and registration.
 */
@Component
public class BpmEventListenerProcessor implements BeanPostProcessor {

    private static final Logger log = LoggerFactory.getLogger(BpmEventListenerProcessor.class);

    private final EventHandlerRegistry registry;

    public BpmEventListenerProcessor(EventHandlerRegistry registry) {
        this.registry = registry;
    }

    @Override
    public Object postProcessAfterInitialization(Object bean, String beanName) {
        for (Method method : bean.getClass().getDeclaredMethods()) {
            if (method.isAnnotationPresent(BpmEventListener.class)) {
                BpmEventListener ann = method.getAnnotation(BpmEventListener.class);
                // Derive event type from first parameter
                if (method.getParameterCount() > 0) {
                    String eventType = method.getParameterTypes()[0].getSimpleName();
                    String handlerName = bean.getClass().getSimpleName() + "." + method.getName();
                    registry.register(eventType, handlerName);
                    log.debug("[EventBus] Registered handler: {} → {} (async={}, order={})",
                            eventType, handlerName, ann.async(), ann.order());
                }
            }
        }
        return bean;
    }
}

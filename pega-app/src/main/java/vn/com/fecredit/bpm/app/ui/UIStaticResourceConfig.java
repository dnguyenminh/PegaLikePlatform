package vn.com.fecredit.bpm.app.ui;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.web.servlet.resource.PathResourceResolver;

import java.io.IOException;

/**
 * Cấu hình serve static assets cho Plugin-based UI:
 *
 * 1. /ui/modules/**  → classpath:/static/modules/  (module JS chunks từ JARs)
 * 2. /ui/**          → classpath:/static/ui/        (shell SPA assets)
 * 3. SPA fallback    → mọi route không phải /api/** đều trả về index.html
 */
@Configuration
public class UIStaticResourceConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Module assets — mỗi module JAR đặt assets tại static/modules/<moduleId>/
        registry.addResourceHandler("/ui/modules/**")
                .addResourceLocations("classpath:/static/modules/")
                .setCachePeriod(3600);

        // Shell SPA assets — also serve at root /assets/ (Vite default base path)
        registry.addResourceHandler("/assets/**")
                .addResourceLocations("classpath:/static/ui/assets/")
                .setCachePeriod(3600);

        // React shim modules for import map (shared React instance for module frontends)
        registry.addResourceHandler("/shims/**")
                .addResourceLocations("classpath:/static/shims/")
                .setCachePeriod(3600);

        // Shell SPA assets
        registry.addResourceHandler("/ui/**")
                .addResourceLocations("classpath:/static/ui/")
                .setCachePeriod(3600)
                .resourceChain(true)
                .addResolver(new SpaFallbackResolver());
    }

    /**
     * SPA fallback resolver: nếu file không tồn tại, trả về index.html
     * để React Router xử lý routing phía client.
     */
    static class SpaFallbackResolver extends PathResourceResolver {
        @Override
        protected Resource getResource(String resourcePath, Resource location) throws IOException {
            Resource resource = location.createRelative(resourcePath);
            if (resource.exists() && resource.isReadable()) {
                return resource;
            }
            // Fallback về index.html cho SPA routing
            return new ClassPathResource("/static/ui/index.html");
        }
    }
}

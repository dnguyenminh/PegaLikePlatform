package vn.com.fecredit.bpm.app.ui;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

/**
 * Catch-all controller cho SPA routing.
 * Mọi request không phải /api/** và không phải static file
 * đều được forward về index.html để React Router xử lý.
 */
@Controller
public class SpaController {

    @RequestMapping(value = {
            "/",
            "/login",
            "/studio",
            "/studio/**",
            "/portal",
            "/portal/**",
            "/cases/**",
            "/workflow/**",
            "/rules/**",
            "/data/**",
            "/integration/**",
            "/sla/**",
            "/security/**",
            "/reports/**",
            "/dashboard/**",
    })
    public String forwardToSpa() {
        return "forward:/ui/index.html";
    }
}

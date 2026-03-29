package vn.com.fecredit.bpm.security.api;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.security.domain.sso.SSOProfile;
import vn.com.fecredit.bpm.security.service.SSOProfileService;

import java.util.List;

/**
 * SSO Profile management REST controller.
 * Exposes OIDC, OAuth2, and SAML profile configuration.
 */
@RestController
@RequestMapping("/api/v1/security/sso-profiles")
@RequiredArgsConstructor
public class SSOProfileController {

    private final SSOProfileService ssoProfileService;

    @GetMapping
    public List<SSOProfile> listAll() {
        return ssoProfileService.findAll();
    }

    @GetMapping("/enabled")
    public List<SSOProfile> listEnabled() {
        return ssoProfileService.findAllEnabled();
    }

    @GetMapping("/{name}")
    public ResponseEntity<SSOProfile> getByName(@PathVariable String name) {
        return ssoProfileService.findByName(name)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

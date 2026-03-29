package vn.com.fecredit.bpm.security.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.security.domain.sso.*;

import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class SSOProfileServiceTest {

    @Mock
    private RuleRepository ruleRepository;

    private final ObjectMapper objectMapper = new ObjectMapper();
    private SSOProfileService service;

    @BeforeEach
    void setUp() {
        service = new SSOProfileService(ruleRepository, objectMapper);
    }

    // --- Helper methods ---

    private Rule buildRule(String ruleType, String name, JsonNode content) {
        return buildRule(ruleType, name, content, RuleStatus.AVAILABLE, "01.01.01");
    }

    private Rule buildRule(String ruleType, String name, JsonNode content,
                           RuleStatus status, String version) {
        return Rule.builder()
                .id(UUID.randomUUID())
                .ruleType(ruleType)
                .name(name)
                .appliesTo("@baseclass")
                .version(version)
                .status(status)
                .content(content)
                .tenantId(UUID.randomUUID())
                .createdBy("admin")
                .build();
    }

    private ObjectNode oidcContent() {
        ObjectNode node = objectMapper.createObjectNode();
        node.put("issuerUrl", "https://accounts.google.com");
        node.put("clientId", "my-client-id");
        node.put("clientSecret", "my-secret");
        node.putArray("scopes").add("openid").add("profile").add("email");
        ObjectNode claims = node.putObject("claimMappings");
        claims.put("sub", "operatorId");
        claims.put("email", "email");
        node.put("redirectUri", "https://app.example.com/callback");
        node.put("enabled", true);
        return node;
    }

    private ObjectNode oauthContent() {
        ObjectNode node = objectMapper.createObjectNode();
        node.put("authorizationUrl", "https://provider.com/authorize");
        node.put("tokenUrl", "https://provider.com/token");
        node.put("clientId", "oauth-client");
        node.put("clientSecret", "oauth-secret");
        node.put("grantType", "AUTHORIZATION_CODE");
        node.putArray("scopes").add("read").add("write");
        node.put("enabled", true);
        return node;
    }

    private ObjectNode samlContent() {
        ObjectNode node = objectMapper.createObjectNode();
        node.put("entityId", "https://app.example.com/saml");
        node.put("ssoUrl", "https://idp.example.com/sso");
        node.put("certificate", "MIICpDCCAYwCCQD...");
        node.put("nameIdFormat", "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress");
        ObjectNode attrs = node.putObject("attributeMappings");
        attrs.put("uid", "operatorId");
        attrs.put("mail", "email");
        node.put("enabled", true);
        return node;
    }

    @Nested
    @DisplayName("findOIDCProfile")
    class FindOIDCProfileTests {

        @Test
        @DisplayName("should resolve OIDC profile from rules table")
        void resolvesOidcProfile() {
            Rule rule = buildRule(SSOProfile.RuleTypes.OIDC_PROFILE, "google-oidc", oidcContent());
            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.OIDC_PROFILE))
                    .thenReturn(List.of(rule));

            Optional<OIDCProfile> result = service.findOIDCProfile("google-oidc");

            assertThat(result).isPresent();
            OIDCProfile profile = result.get();
            assertThat(profile.profileName()).isEqualTo("google-oidc");
            assertThat(profile.issuerUrl()).isEqualTo("https://accounts.google.com");
            assertThat(profile.clientId()).isEqualTo("my-client-id");
            assertThat(profile.clientSecret()).isEqualTo("my-secret");
            assertThat(profile.scopes()).containsExactly("openid", "profile", "email");
            assertThat(profile.claimMappings()).containsEntry("sub", "operatorId");
            assertThat(profile.redirectUri()).isEqualTo("https://app.example.com/callback");
            assertThat(profile.enabled()).isTrue();
            assertThat(profile.protocol()).isEqualTo(SSOProfile.SSOProtocol.OIDC);
        }

        @Test
        @DisplayName("should return empty when OIDC profile not found")
        void returnsEmptyWhenNotFound() {
            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.OIDC_PROFILE))
                    .thenReturn(List.of());

            assertThat(service.findOIDCProfile("nonexistent")).isEmpty();
        }

        @Test
        @DisplayName("should pick highest version when multiple versions exist")
        void picksHighestVersion() {
            Rule v1 = buildRule(SSOProfile.RuleTypes.OIDC_PROFILE, "google-oidc",
                    oidcContent(), RuleStatus.AVAILABLE, "01.01.01");
            ObjectNode v2Content = oidcContent();
            v2Content.put("issuerUrl", "https://accounts.google.com/v2");
            Rule v2 = buildRule(SSOProfile.RuleTypes.OIDC_PROFILE, "google-oidc",
                    v2Content, RuleStatus.AVAILABLE, "01.02.01");

            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.OIDC_PROFILE))
                    .thenReturn(List.of(v1, v2));

            Optional<OIDCProfile> result = service.findOIDCProfile("google-oidc");
            assertThat(result).isPresent();
            assertThat(result.get().issuerUrl()).isEqualTo("https://accounts.google.com/v2");
        }

        @Test
        @DisplayName("should skip DRAFT rules")
        void skipsDraftRules() {
            Rule draft = buildRule(SSOProfile.RuleTypes.OIDC_PROFILE, "google-oidc",
                    oidcContent(), RuleStatus.DRAFT, "01.01.01");
            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.OIDC_PROFILE))
                    .thenReturn(List.of(draft));

            assertThat(service.findOIDCProfile("google-oidc")).isEmpty();
        }
    }

    @Nested
    @DisplayName("findOAuthProvider")
    class FindOAuthProviderTests {

        @Test
        @DisplayName("should resolve OAuth2 provider from rules table")
        void resolvesOAuthProvider() {
            Rule rule = buildRule(SSOProfile.RuleTypes.OAUTH_PROVIDER, "github-oauth", oauthContent());
            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.OAUTH_PROVIDER))
                    .thenReturn(List.of(rule));

            Optional<OAuthProvider> result = service.findOAuthProvider("github-oauth");

            assertThat(result).isPresent();
            OAuthProvider provider = result.get();
            assertThat(provider.profileName()).isEqualTo("github-oauth");
            assertThat(provider.authorizationUrl()).isEqualTo("https://provider.com/authorize");
            assertThat(provider.tokenUrl()).isEqualTo("https://provider.com/token");
            assertThat(provider.clientId()).isEqualTo("oauth-client");
            assertThat(provider.grantType()).isEqualTo(OAuthProvider.GrantType.AUTHORIZATION_CODE);
            assertThat(provider.scopes()).containsExactly("read", "write");
            assertThat(provider.protocol()).isEqualTo(SSOProfile.SSOProtocol.OAUTH2);
        }
    }

    @Nested
    @DisplayName("findSAMLProfile")
    class FindSAMLProfileTests {

        @Test
        @DisplayName("should resolve SAML profile from rules table")
        void resolvesSamlProfile() {
            Rule rule = buildRule(SSOProfile.RuleTypes.SAML_AUTH_PROFILE, "corp-saml", samlContent());
            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.SAML_AUTH_PROFILE))
                    .thenReturn(List.of(rule));

            Optional<SAMLAuthProfile> result = service.findSAMLProfile("corp-saml");

            assertThat(result).isPresent();
            SAMLAuthProfile profile = result.get();
            assertThat(profile.profileName()).isEqualTo("corp-saml");
            assertThat(profile.entityId()).isEqualTo("https://app.example.com/saml");
            assertThat(profile.ssoUrl()).isEqualTo("https://idp.example.com/sso");
            assertThat(profile.certificate()).isEqualTo("MIICpDCCAYwCCQD...");
            assertThat(profile.nameIdFormat()).contains("emailAddress");
            assertThat(profile.attributeMappings()).containsEntry("uid", "operatorId");
            assertThat(profile.protocol()).isEqualTo(SSOProfile.SSOProtocol.SAML);
        }
    }

    @Nested
    @DisplayName("findByName (cross-type)")
    class FindByNameTests {

        @Test
        @DisplayName("should find OIDC profile by name across all types")
        void findsOidcByName() {
            Rule rule = buildRule(SSOProfile.RuleTypes.OIDC_PROFILE, "my-sso", oidcContent());
            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.OIDC_PROFILE))
                    .thenReturn(List.of(rule));

            Optional<SSOProfile> result = service.findByName("my-sso");
            assertThat(result).isPresent();
            assertThat(result.get()).isInstanceOf(OIDCProfile.class);
        }

        @Test
        @DisplayName("should return empty when no profile matches name")
        void returnsEmptyWhenNoMatch() {
            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.OIDC_PROFILE))
                    .thenReturn(List.of());
            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.OAUTH_PROVIDER))
                    .thenReturn(List.of());
            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.SAML_AUTH_PROFILE))
                    .thenReturn(List.of());

            assertThat(service.findByName("nonexistent")).isEmpty();
        }

        @Test
        @DisplayName("should throw on null profileName")
        void throwsOnNull() {
            assertThatThrownBy(() -> service.findByName(null))
                    .isInstanceOf(NullPointerException.class);
        }
    }

    @Nested
    @DisplayName("findAll / findAllEnabled")
    class FindAllTests {

        @Test
        @DisplayName("should list all SSO profiles across types")
        void listsAllProfiles() {
            Rule oidc = buildRule(SSOProfile.RuleTypes.OIDC_PROFILE, "google", oidcContent());
            Rule oauth = buildRule(SSOProfile.RuleTypes.OAUTH_PROVIDER, "github", oauthContent());
            Rule saml = buildRule(SSOProfile.RuleTypes.SAML_AUTH_PROFILE, "corp", samlContent());

            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.OIDC_PROFILE))
                    .thenReturn(List.of(oidc));
            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.OAUTH_PROVIDER))
                    .thenReturn(List.of(oauth));
            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.SAML_AUTH_PROFILE))
                    .thenReturn(List.of(saml));

            List<SSOProfile> all = service.findAll();
            assertThat(all).hasSize(3);
            assertThat(all).extracting(SSOProfile::profileName)
                    .containsExactly("google", "github", "corp");
        }

        @Test
        @DisplayName("should filter only enabled profiles")
        void filtersEnabled() {
            ObjectNode disabledContent = oidcContent();
            disabledContent.put("enabled", false);
            Rule disabled = buildRule(SSOProfile.RuleTypes.OIDC_PROFILE, "disabled-oidc", disabledContent);
            Rule enabled = buildRule(SSOProfile.RuleTypes.OAUTH_PROVIDER, "enabled-oauth", oauthContent());

            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.OIDC_PROFILE))
                    .thenReturn(List.of(disabled));
            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.OAUTH_PROVIDER))
                    .thenReturn(List.of(enabled));
            when(ruleRepository.findByRuleType(SSOProfile.RuleTypes.SAML_AUTH_PROFILE))
                    .thenReturn(List.of());

            List<SSOProfile> result = service.findAllEnabled();
            assertThat(result).hasSize(1);
            assertThat(result.getFirst().profileName()).isEqualTo("enabled-oauth");
        }
    }

    @Nested
    @DisplayName("ruleType() default method")
    class RuleTypeTests {

        @Test
        @DisplayName("each profile variant returns correct rule type")
        void correctRuleTypes() {
            OIDCProfile oidc = new OIDCProfile("test", "url", "id", "secret",
                    List.of(), Map.of(), "uri", true);
            OAuthProvider oauth = new OAuthProvider("test", "auth", "token", "id", "secret",
                    OAuthProvider.GrantType.AUTHORIZATION_CODE, List.of(), true);
            SAMLAuthProfile saml = new SAMLAuthProfile("test", "entity", "sso", "cert",
                    "format", Map.of(), true);

            assertThat(oidc.ruleType()).isEqualTo("Rule-Security-OIDCProfile");
            assertThat(oauth.ruleType()).isEqualTo("Rule-Security-OAuthProvider");
            assertThat(saml.ruleType()).isEqualTo("Rule-Security-SAMLAuthProfile");
        }
    }
}

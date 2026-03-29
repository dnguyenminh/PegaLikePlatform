package vn.com.fecredit.bpm.security.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.security.domain.sso.*;

import java.util.*;
import java.util.stream.Stream;

/**
 * Service for resolving SSO profiles from the rules table.
 *
 * <p>SSO profiles are stored as Rules with specific rule_type values:
 * <ul>
 *   <li>Rule-Security-OIDCProfile</li>
 *   <li>Rule-Security-OAuthProvider</li>
 *   <li>Rule-Security-SAMLAuthProfile</li>
 * </ul>
 *
 * <p>The JSONB content of each rule is deserialized into the corresponding
 * sealed interface variant ({@link OIDCProfile}, {@link OAuthProvider},
 * {@link SAMLAuthProfile}).
 */
@Service
@RequiredArgsConstructor
public class SSOProfileService {

    private static final Logger log = LoggerFactory.getLogger(SSOProfileService.class);
    private static final List<RuleStatus> ACTIVE_STATUSES = List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN);

    private final RuleRepository ruleRepository;
    private final ObjectMapper objectMapper;

    /**
     * Find an SSO profile by name, searching across all SSO rule types.
     *
     * @param profileName the profile name (Rule.name)
     * @return the SSO profile, or empty if not found
     */
    public Optional<SSOProfile> findByName(String profileName) {
        Objects.requireNonNull(profileName, "profileName must not be null");

        return Stream.of(
                        SSOProfile.RuleTypes.OIDC_PROFILE,
                        SSOProfile.RuleTypes.OAUTH_PROVIDER,
                        SSOProfile.RuleTypes.SAML_AUTH_PROFILE)
                .map(ruleType -> findRuleByTypeAndName(ruleType, profileName))
                .filter(Optional::isPresent)
                .map(Optional::get)
                .map(this::toSSOProfile)
                .filter(Optional::isPresent)
                .map(Optional::get)
                .findFirst();
    }

    /**
     * Find an OIDC profile by name.
     */
    public Optional<OIDCProfile> findOIDCProfile(String profileName) {
        return findRuleByTypeAndName(SSOProfile.RuleTypes.OIDC_PROFILE, profileName)
                .flatMap(this::toOIDCProfile);
    }

    /**
     * Find an OAuth2 provider by name.
     */
    public Optional<OAuthProvider> findOAuthProvider(String profileName) {
        return findRuleByTypeAndName(SSOProfile.RuleTypes.OAUTH_PROVIDER, profileName)
                .flatMap(this::toOAuthProvider);
    }

    /**
     * Find a SAML auth profile by name.
     */
    public Optional<SAMLAuthProfile> findSAMLProfile(String profileName) {
        return findRuleByTypeAndName(SSOProfile.RuleTypes.SAML_AUTH_PROFILE, profileName)
                .flatMap(this::toSAMLProfile);
    }

    /**
     * List all SSO profiles across all types.
     */
    public List<SSOProfile> findAll() {
        List<SSOProfile> profiles = new ArrayList<>();
        for (String ruleType : List.of(
                SSOProfile.RuleTypes.OIDC_PROFILE,
                SSOProfile.RuleTypes.OAUTH_PROVIDER,
                SSOProfile.RuleTypes.SAML_AUTH_PROFILE)) {
            ruleRepository.findByRuleType(ruleType).stream()
                    .filter(r -> ACTIVE_STATUSES.contains(r.getStatus()))
                    .map(this::toSSOProfile)
                    .filter(Optional::isPresent)
                    .map(Optional::get)
                    .forEach(profiles::add);
        }
        return Collections.unmodifiableList(profiles);
    }

    /**
     * List all enabled SSO profiles.
     */
    public List<SSOProfile> findAllEnabled() {
        return findAll().stream()
                .filter(SSOProfile::enabled)
                .toList();
    }

    // --- Internal helpers ---

    private Optional<Rule> findRuleByTypeAndName(String ruleType, String profileName) {
        return ruleRepository.findByRuleType(ruleType).stream()
                .filter(r -> r.getName().equals(profileName))
                .filter(r -> ACTIVE_STATUSES.contains(r.getStatus()))
                .max(Comparator.comparing(Rule::getVersion));
    }

    Optional<SSOProfile> toSSOProfile(Rule rule) {
        return switch (rule.getRuleType()) {
            case SSOProfile.RuleTypes.OIDC_PROFILE -> toOIDCProfile(rule).map(p -> p);
            case SSOProfile.RuleTypes.OAUTH_PROVIDER -> toOAuthProvider(rule).map(p -> p);
            case SSOProfile.RuleTypes.SAML_AUTH_PROFILE -> toSAMLProfile(rule).map(p -> p);
            default -> {
                log.warn("Unknown SSO rule type: {}", rule.getRuleType());
                yield Optional.empty();
            }
        };
    }

    private Optional<OIDCProfile> toOIDCProfile(Rule rule) {
        try {
            JsonNode c = rule.getContent();
            return Optional.of(new OIDCProfile(
                    rule.getName(),
                    textOrNull(c, "issuerUrl"),
                    textOrNull(c, "clientId"),
                    textOrNull(c, "clientSecret"),
                    jsonListOfStrings(c, "scopes"),
                    jsonMapOfStrings(c, "claimMappings"),
                    textOrNull(c, "redirectUri"),
                    boolOrDefault(c, "enabled", true)
            ));
        } catch (Exception e) {
            log.error("Failed to parse OIDCProfile from rule {}: {}", rule.getName(), e.getMessage());
            return Optional.empty();
        }
    }

    private Optional<OAuthProvider> toOAuthProvider(Rule rule) {
        try {
            JsonNode c = rule.getContent();
            String grantTypeStr = textOrNull(c, "grantType");
            OAuthProvider.GrantType grantType = grantTypeStr != null
                    ? OAuthProvider.GrantType.valueOf(grantTypeStr)
                    : OAuthProvider.GrantType.AUTHORIZATION_CODE;
            return Optional.of(new OAuthProvider(
                    rule.getName(),
                    textOrNull(c, "authorizationUrl"),
                    textOrNull(c, "tokenUrl"),
                    textOrNull(c, "clientId"),
                    textOrNull(c, "clientSecret"),
                    grantType,
                    jsonListOfStrings(c, "scopes"),
                    boolOrDefault(c, "enabled", true)
            ));
        } catch (Exception e) {
            log.error("Failed to parse OAuthProvider from rule {}: {}", rule.getName(), e.getMessage());
            return Optional.empty();
        }
    }

    private Optional<SAMLAuthProfile> toSAMLProfile(Rule rule) {
        try {
            JsonNode c = rule.getContent();
            return Optional.of(new SAMLAuthProfile(
                    rule.getName(),
                    textOrNull(c, "entityId"),
                    textOrNull(c, "ssoUrl"),
                    textOrNull(c, "certificate"),
                    textOrNull(c, "nameIdFormat"),
                    jsonMapOfStrings(c, "attributeMappings"),
                    boolOrDefault(c, "enabled", true)
            ));
        } catch (Exception e) {
            log.error("Failed to parse SAMLAuthProfile from rule {}: {}", rule.getName(), e.getMessage());
            return Optional.empty();
        }
    }

    private String textOrNull(JsonNode node, String field) {
        JsonNode f = node.get(field);
        return (f != null && !f.isNull()) ? f.asText() : null;
    }

    private boolean boolOrDefault(JsonNode node, String field, boolean defaultValue) {
        JsonNode f = node.get(field);
        return (f != null && !f.isNull()) ? f.asBoolean() : defaultValue;
    }

    private List<String> jsonListOfStrings(JsonNode node, String field) {
        JsonNode f = node.get(field);
        if (f == null || !f.isArray()) return List.of();
        List<String> result = new ArrayList<>();
        f.forEach(item -> result.add(item.asText()));
        return Collections.unmodifiableList(result);
    }

    private Map<String, String> jsonMapOfStrings(JsonNode node, String field) {
        JsonNode f = node.get(field);
        if (f == null || !f.isObject()) return Map.of();
        Map<String, String> result = new LinkedHashMap<>();
        f.fields().forEachRemaining(entry -> result.put(entry.getKey(), entry.getValue().asText()));
        return Collections.unmodifiableMap(result);
    }
}

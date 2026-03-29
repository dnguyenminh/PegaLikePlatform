package vn.com.fecredit.bpm.app.config;

import vn.com.fecredit.bpm.core.ui.UIModule;
import vn.com.fecredit.bpm.security.domain.AccessGroup;
import vn.com.fecredit.bpm.security.domain.AccessRole;
import vn.com.fecredit.bpm.security.domain.Operator;
import vn.com.fecredit.bpm.security.domain.security.OperatorProfile;
import vn.com.fecredit.bpm.security.engine.SecurityEngine;
import vn.com.fecredit.bpm.security.repository.AccessGroupRepository;
import vn.com.fecredit.bpm.security.repository.AccessRoleRepository;
import vn.com.fecredit.bpm.security.repository.OperatorRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Set;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final SecurityEngine securityEngine;
    private final PasswordEncoder passwordEncoder;
    private final OperatorRepository operatorRepository;
    private final AccessGroupRepository accessGroupRepository;
    private final AccessRoleRepository accessRoleRepository;

    @Override
    public void run(String... args) {
        var adminGroup = seedAccessGroup();
        var operatorGroup = seedOperatorAccessGroup();
        seedAdminOperator(adminGroup);
        seedOperatorUser(operatorGroup);
        // E2E test users
        seedUser("operator1", "Operator", "One", "operator1@fecredit.com.vn", operatorGroup, "CaseWorkers", "Operations");
        seedUser("operator_user", "Operator", "User", "opuser@fecredit.com.vn", operatorGroup, "CaseWorkers", "Operations");
        seedUser("studio_user", "Studio", "User", "studio@fecredit.com.vn", adminGroup, "SysAdmin", "IT");
    }

    private AccessGroup seedAccessGroup() {
        // Save role first to avoid TransientObjectException
        var role = accessRoleRepository.findByRoleName("ADMIN").orElseGet(() ->
            accessRoleRepository.save(AccessRole.builder()
                .roleName("ADMIN")
                .description("System Administrator with full access")
                .privileges(Set.of("CanOverrideSLA", "CanReassign", "CanDeleteCase",
                        "CanManageTenants", "CanDeployRAP", "CanAccessDevStudio"))
                .build())
        );

        return accessGroupRepository.findByGroupName("SysAdmin").map(existing -> {
            // Always ensure SysAdmin has STUDIO portal — fixes admin landing on operator portal
            if (existing.getDefaultPortal() != UIModule.PortalType.STUDIO) {
                log.info("Fixing SysAdmin AccessGroup: defaultPortal {} → STUDIO", existing.getDefaultPortal());
                existing.setDefaultPortal(UIModule.PortalType.STUDIO);
                existing = accessGroupRepository.save(existing);
            }
            // Ensure roles are assigned
            if (existing.getRoles() == null || existing.getRoles().isEmpty()) {
                existing.setRoles(Set.of(role));
                existing = accessGroupRepository.save(existing);
            }
            return existing;
        }).orElseGet(() -> {
            log.info("Creating SysAdmin AccessGroup with STUDIO portal...");
            var group = AccessGroup.builder()
                    .groupName("SysAdmin")
                    .applicationName("BPM-Platform")
                    .defaultPortal(UIModule.PortalType.STUDIO)
                    .roles(Set.of(role))
                    .build();
            return accessGroupRepository.save(group);
        });
    }

    private void seedAdminOperator(AccessGroup adminGroup) {
        String adminId = "admin";

        // Seed OperatorProfile (used by SecurityEngine)
        if (securityEngine.getOperator(adminId).isEmpty()) {
            log.info("Seeding admin OperatorProfile...");
            var profile = new OperatorProfile();
            profile.setOperatorId(adminId);
            profile.setFullName("Platform Administrator");
            profile.setEmail("admin@fecredit.com.vn");
            profile.setPasswordHash("password123");
            profile.setDefaultAccessGroup("SysAdmin");
            profile.setOrganization("FE Credit");
            profile.setDepartment("IT");
            securityEngine.createOperator(profile);
        }

        // Seed Operator entity (used by AuthenticationService for JWT login)
        operatorRepository.findByOperatorId(adminId).ifPresentOrElse(
            existing -> {
                // Always ensure admin has SysAdmin access group with STUDIO portal
                boolean updated = false;
                if (existing.getAccessGroup() == null
                        || !adminGroup.getGroupName().equals(existing.getAccessGroup().getGroupName())) {
                    existing.setAccessGroup(adminGroup);
                    updated = true;
                }
                if (!existing.isActive()) {
                    existing.setActive(true);
                    updated = true;
                }
                if (updated) {
                    operatorRepository.save(existing);
                    log.info("Updated admin Operator: accessGroup=SysAdmin, defaultPortal=STUDIO");
                }
            },
            () -> {
                log.info("Creating admin Operator entity...");
                var op = Operator.builder()
                        .operatorId(adminId)
                        .firstName("Platform")
                        .lastName("Administrator")
                        .email("admin@fecredit.com.vn")
                        .password(passwordEncoder.encode("password123"))
                        .accessGroup(adminGroup)
                        .isActive(true)
                        .build();
                operatorRepository.save(op);
                log.info("Admin Operator created: defaultPortal=STUDIO, accessGroup=SysAdmin");
            }
        );
    }

    private AccessGroup seedOperatorAccessGroup() {
        var role = accessRoleRepository.findByRoleName("CASE_WORKER").orElseGet(() ->
            accessRoleRepository.save(AccessRole.builder()
                .roleName("CASE_WORKER")
                .description("Case Worker with standard access")
                .privileges(Set.of("CanCreateCase", "CanCompleteAssignment", "CanViewWorklist"))
                .build())
        );

        return accessGroupRepository.findByGroupName("CaseWorkers").map(existing -> {
            if (existing.getDefaultPortal() != UIModule.PortalType.OPERATOR) {
                existing.setDefaultPortal(UIModule.PortalType.OPERATOR);
                existing = accessGroupRepository.save(existing);
            }
            return existing;
        }).orElseGet(() -> {
            log.info("Creating CaseWorkers AccessGroup with OPERATOR portal...");
            var group = AccessGroup.builder()
                    .groupName("CaseWorkers")
                    .applicationName("BPM-Platform")
                    .defaultPortal(UIModule.PortalType.OPERATOR)
                    .roles(Set.of(role))
                    .build();
            return accessGroupRepository.save(group);
        });
    }

    private void seedUser(String userId, String firstName, String lastName, String email,
                          AccessGroup group, String accessGroupName, String department) {
        if (securityEngine.getOperator(userId).isEmpty()) {
            var profile = new OperatorProfile();
            profile.setOperatorId(userId);
            profile.setFullName(firstName + " " + lastName);
            profile.setEmail(email);
            profile.setPasswordHash("password123");
            profile.setDefaultAccessGroup(accessGroupName);
            profile.setOrganization("FE Credit");
            profile.setDepartment(department);
            securityEngine.createOperator(profile);
        }
        operatorRepository.findByOperatorId(userId).ifPresentOrElse(
            existing -> {
                if (existing.getAccessGroup() == null
                        || !group.getGroupName().equals(existing.getAccessGroup().getGroupName())) {
                    existing.setAccessGroup(group);
                    operatorRepository.save(existing);
                }
            },
            () -> {
                var op = Operator.builder()
                        .operatorId(userId)
                        .firstName(firstName)
                        .lastName(lastName)
                        .email(email)
                        .password(passwordEncoder.encode("password123"))
                        .accessGroup(group)
                        .isActive(true)
                        .build();
                operatorRepository.save(op);
                log.info("User {} created: accessGroup={}", userId, accessGroupName);
            }
        );
    }

    private void seedOperatorUser(AccessGroup operatorGroup) {
        String userId = "operator";

        if (securityEngine.getOperator(userId).isEmpty()) {
            log.info("Seeding operator OperatorProfile...");
            var profile = new OperatorProfile();
            profile.setOperatorId(userId);
            profile.setFullName("Case Worker");
            profile.setEmail("operator@fecredit.com.vn");
            profile.setPasswordHash("password123");
            profile.setDefaultAccessGroup("CaseWorkers");
            profile.setOrganization("FE Credit");
            profile.setDepartment("Operations");
            securityEngine.createOperator(profile);
        }

        operatorRepository.findByOperatorId(userId).ifPresentOrElse(
            existing -> {
                if (existing.getAccessGroup() == null
                        || !operatorGroup.getGroupName().equals(existing.getAccessGroup().getGroupName())) {
                    existing.setAccessGroup(operatorGroup);
                    operatorRepository.save(existing);
                    log.info("Updated operator user: accessGroup=CaseWorkers, defaultPortal=OPERATOR");
                }
            },
            () -> {
                log.info("Creating operator user entity...");
                var op = Operator.builder()
                        .operatorId(userId)
                        .firstName("Case")
                        .lastName("Worker")
                        .email("operator@fecredit.com.vn")
                        .password(passwordEncoder.encode("password123"))
                        .accessGroup(operatorGroup)
                        .isActive(true)
                        .build();
                operatorRepository.save(op);
                log.info("Operator user created: defaultPortal=OPERATOR, accessGroup=CaseWorkers");
            }
        );
    }
}

package vn.com.fecredit.bpm.security.domain;

import jakarta.persistence.*;
import lombok.*;
import vn.com.fecredit.bpm.core.ui.UIModule;
import java.util.Set;

@Entity
@Table(name = "access_groups")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AccessGroup {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false, unique = true)
    private String groupName; // e.g., Administrators, Authors, Users

    private String applicationName;
    private String applicationVersion;

    @Enumerated(EnumType.STRING)
    @Column(name = "default_portal", nullable = false)
    @Builder.Default
    private UIModule.PortalType defaultPortal = UIModule.PortalType.OPERATOR;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
        name = "access_group_roles",
        joinColumns = @JoinColumn(name = "access_group_id"),
        inverseJoinColumns = @JoinColumn(name = "role_id")
    )
    private Set<AccessRole> roles;

    // Base Rule Pattern metadata
    private String rulesetName;
    private String rulesetVersion;
}

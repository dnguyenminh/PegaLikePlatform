package vn.com.fecredit.bpm.security.domain;

import jakarta.persistence.*;
import lombok.*;
import java.util.Set;

@Entity
@Table(name = "access_roles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AccessRole {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false, unique = true)
    private String roleName; // e.g., SysAdmin, Developer, User

    private String description;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "role_privileges", joinColumns = @JoinColumn(name = "role_id"))
    @Column(name = "privilege")
    @com.fasterxml.jackson.annotation.JsonIgnore
    private Set<String> privileges;

    // Base Rule Pattern metadata
    private String rulesetName;
    private String rulesetVersion;
}

package com.antigravity.pega.domain;

import jakarta.persistence.*;
import lombok.*;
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

    @ManyToMany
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

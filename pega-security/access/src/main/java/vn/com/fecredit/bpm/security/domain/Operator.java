package vn.com.fecredit.bpm.security.domain;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "operators")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Operator {
    @Id
    @Column(nullable = false, unique = true)
    private String operatorId; // pyUserName in Pega

    private String firstName;
    private String lastName;
    private String email;
    private String password; // In a real app, this would be hashed

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "access_group_id")
    private AccessGroup accessGroup;

    private boolean isActive = true;

    // Base Rule Pattern metadata
    private String rulesetName;
    private String rulesetVersion;
}

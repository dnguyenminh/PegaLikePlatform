package com.antigravity.pega.service;

import com.antigravity.pega.domain.RulesetEntity;
import com.antigravity.pega.repository.RulesetRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class DevOpsServiceTest {

    @Mock private RulesetRepository rulesetRepository;

    @InjectMocks
    private DevOpsService devOpsService;

    @Test
    void testLockRuleset_Successful() {
        RulesetEntity ruleset = new RulesetEntity();
        ruleset.setName("PegaRules");
        ruleset.setLocked(false);

        when(rulesetRepository.findByName("PegaRules")).thenReturn(Optional.of(ruleset));
        when(rulesetRepository.save(ruleset)).thenReturn(ruleset);

        devOpsService.lockRuleset("PegaRules");
        
        assertTrue(ruleset.isLocked());
    }
}

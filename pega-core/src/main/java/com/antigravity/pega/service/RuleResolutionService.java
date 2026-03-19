package com.antigravity.pega.service;

import com.antigravity.pega.repository.ClassRepository;
import com.antigravity.pega.core.rule.BaseRule;

import java.util.List;
import java.util.function.Function;

/**
 * Compatibility wrapper to satisfy older tests and modules that expect
 * com.antigravity.pega.service.RuleResolutionService with a resolveRules API.
 *
 * This class extends the core RuleResolutionService so it is assignable where
 * com.antigravity.pega.core.rule.RuleResolutionService is expected by tests.
 */
public class RuleResolutionService extends com.antigravity.pega.core.rule.RuleResolutionService {

    public RuleResolutionService(ClassRepository classRepository) {
        // Accept the ClassRepository parameter to match existing constructors used in tests.
        // No-op with it; core implementation uses no constructor args.
        super();
    }

    public <T extends BaseRule> List<T> resolveRules(String className, Function<String, List<T>> repositoryFn) {
        return this.resolveAll(className, repositoryFn);
    }
}
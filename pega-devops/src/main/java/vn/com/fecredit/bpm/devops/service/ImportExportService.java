package vn.com.fecredit.bpm.devops.service;

import com.fasterxml.jackson.databind.JsonNode;
import vn.com.fecredit.bpm.devops.domain.ConflictResolution;
import vn.com.fecredit.bpm.devops.domain.ImportResult;
import vn.com.fecredit.bpm.devops.domain.PatchDefinition;

import java.util.List;
import java.util.UUID;

/**
 * Import/Export service for RAP packages, bulk JSON rules, and patch management.
 * Corresponds to Admin Console → Import/Export section (E4.8).
 */
public interface ImportExportService {

    /**
     * Import a RAP ZIP package: reads manifest, validates, imports rules.
     *
     * @param zipBytes         the RAP ZIP file bytes
     * @param tenantId         target tenant
     * @param operatorId       operator performing the import
     * @param conflictStrategy how to handle rules that already exist
     * @return import result with counts and conflict details
     */
    ImportResult importRAP(byte[] zipBytes, UUID tenantId, String operatorId,
                           ConflictResolution conflictStrategy);

    /**
     * Bulk import rules from a list of JSON nodes.
     *
     * @param rulesJson        list of rule JSON objects
     * @param tenantId         target tenant
     * @param operatorId       operator performing the import
     * @param conflictStrategy how to handle rules that already exist
     * @return import result
     */
    ImportResult bulkImportRules(List<JsonNode> rulesJson, UUID tenantId, String operatorId,
                                 ConflictResolution conflictStrategy);

    /**
     * Apply a patch (Rule-Admin-Patch): collect the specified rules and package them,
     * then import into the target system.
     *
     * @param patchDefinition  the patch definition with included rules
     * @param tenantId         target tenant
     * @param operatorId       operator applying the patch
     * @param conflictStrategy how to handle conflicts
     * @return import result
     */
    ImportResult applyPatch(PatchDefinition patchDefinition, UUID tenantId, String operatorId,
                            ConflictResolution conflictStrategy);
}

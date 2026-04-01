#!/bin/bash
# Usage: ./run-batch.sh <batch_id> <qa_name>
# Example: ./run-batch.sh 1 QA-1
#
# Runs a specific batch of E2E scenarios and outputs results to logs/

BATCH_ID=$1
QA_NAME=${2:-"QA-X"}
PLAN_FILE="e2e-batch-plan.json"
LOG_DIR="logs/round-$(date +%Y%m%d-%H%M)"
RESULT_FILE="$LOG_DIR/batch-${BATCH_ID}-${QA_NAME}.log"
BUG_FILE="$LOG_DIR/bugs-${BATCH_ID}-${QA_NAME}.md"

mkdir -p "$LOG_DIR"

# Extract feature files for this batch from JSON plan
FILES=$(python3 -c "
import json
with open('$PLAN_FILE') as f:
    plan = json.load(f)
batch = next(b for b in plan['batches'] if b['id'] == $BATCH_ID)
print(' '.join(batch['files']))
")

echo "=== Batch $BATCH_ID ($QA_NAME) ===" | tee "$RESULT_FILE"
echo "Files: $FILES" | tee -a "$RESULT_FILE"
echo "Started: $(date)" | tee -a "$RESULT_FILE"
echo "" >> "$RESULT_FILE"

# Run Cucumber for these specific feature files
FEATURE_ARGS=""
for f in $FILES; do
    FEATURE_ARGS="$FEATURE_ARGS --features src/test/resources/$f"
done

cd "$(dirname "$0")"
../gradlew :pega-e2e:test \
  -Dcucumber.features="$(echo $FILES | tr ' ' ',')" \
  -Dcucumber.plugin="pretty,json:$LOG_DIR/batch-${BATCH_ID}.json" \
  2>&1 | tee -a "$RESULT_FILE"

EXIT_CODE=$?
echo "" >> "$RESULT_FILE"
echo "Exit code: $EXIT_CODE" >> "$RESULT_FILE"
echo "Finished: $(date)" >> "$RESULT_FILE"

# Generate bug report skeleton
echo "# Bug Report — Batch $BATCH_ID ($QA_NAME)" > "$BUG_FILE"
echo "" >> "$BUG_FILE"
echo "**Date:** $(date +%Y-%m-%d)" >> "$BUG_FILE"
echo "**Round:** 1" >> "$BUG_FILE"
echo "**Status:** $([ $EXIT_CODE -eq 0 ] && echo 'ALL PASS ✅' || echo 'HAS FAILURES ❌')" >> "$BUG_FILE"
echo "" >> "$BUG_FILE"
echo "## Scenarios" >> "$BUG_FILE"
echo "" >> "$BUG_FILE"
echo "| # | Feature | Scenario | Status | Bug Description |" >> "$BUG_FILE"
echo "|---|---------|----------|--------|-----------------|" >> "$BUG_FILE"
echo "| 1 | | | PASS/FAIL | |" >> "$BUG_FILE"
echo "" >> "$BUG_FILE"
echo "## Bugs Found" >> "$BUG_FILE"
echo "" >> "$BUG_FILE"
echo "_(Fill in after review)_" >> "$BUG_FILE"

echo ""
echo "Results: $RESULT_FILE"
echo "Bug template: $BUG_FILE"

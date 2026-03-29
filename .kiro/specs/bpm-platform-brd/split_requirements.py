#!/usr/bin/env python3
"""Split requirements.md into smaller files. Run: python3 split_requirements.py"""
import os, shutil
D = os.path.dirname(os.path.abspath(__file__))
S = os.path.join(D, 'requirements.md')
B = os.path.join(D, 'requirements-FULL-BACKUP.md')
if not os.path.exists(B):
    shutil.copy2(S, B)
    print("Backed up requirements.md")
else:
    S = B
with open(S, 'r', encoding='utf-8') as f:
    L = f.readlines()
T = len(L)
print(f"Total: {T} lines")
secs = [
    ('requirements-A-rule-types-catalog.md', 83, 976),
    ('requirements-B-oop-design.md', 977, 1166),
    ('requirements-C-designer-screens.md', 1167, 1654),
    ('requirements-D-bpm-methodology.md', 1655, 1846),
    ('requirements-E-portal-architecture.md', 1847, 2163),
    ('requirements-F-technical.md', 2164, 2209),
    ('requirements-G01-core-data-model.md', 2210, 2535),
    ('requirements-G02-process-workflow.md', 2536, 2915),
    ('requirements-G03-decision-logic.md', 2916, 3251),
    ('requirements-G04-data-transformation.md', 3252, 3528),
    ('requirements-G05-user-interface.md', 3529, 3937),
    ('requirements-G06-integration.md', 3938, 5518),
    ('requirements-G07-security.md', 5519, 7596),
    ('requirements-G08-remaining.md', 7597, 9255),
    ('requirements-G09-extended-details.md', 9256, 11574),
    ('requirements-H-clipboard.md', 11575, 11676),
    ('requirements-I-events.md', 11677, 11794),
    ('requirements-J-multi-tenancy.md', 11795, 11850),
    ('requirements-K-monitoring.md', 11851, 11955),
    ('requirements-L-error-handling.md', 11956, 12055),
    ('requirements-M-testing.md', 12056, 12170),
    ('requirements-N-deployment.md', 12171, 12269),
    ('requirements-O1-core-rules.md', 12270, 13409),
    ('requirements-O2-decision-activity.md', 13410, 14271),
    ('requirements-O3-ui-process.md', 14272, 15080),
    ('requirements-O4-integration-comm.md', 15081, T),
]
for fn, s, e in secs:
    c = ''.join(L[s-1:min(e,T)]).strip()+'\n'
    with open(os.path.join(D, fn), 'w', encoding='utf-8') as f:
        f.write(c)
    print(f"  {fn}: {s}-{e} ({c.count(chr(10))} lines)")
# Index
h = ''.join(L[0:82]).strip()
idx = h + """

---

## Mục Lục Tài Liệu Yêu Cầu

Tài liệu BRD đã được tách thành các file nhỏ hơn để dễ quản lý:

### Phần A-F: Yêu Cầu Chính

| File | Nội Dung | Yêu Cầu |
|------|----------|----------|
| [requirements-A-rule-types-catalog.md](requirements-A-rule-types-catalog.md) | Danh mục 158 Rule Types (28 nhóm) | A1-A29 |
| [requirements-B-oop-design.md](requirements-B-oop-design.md) | Thiết kế OOP: Class Hierarchy, Rule Resolution | B1-B6 |
| [requirements-C-designer-screens.md](requirements-C-designer-screens.md) | Màn hình thiết kế (Designer Screens) | C1-C16 |
| [requirements-D-bpm-methodology.md](requirements-D-bpm-methodology.md) | Phương pháp thiết kế BPM | D1-D10 |
| [requirements-E-portal-architecture.md](requirements-E-portal-architecture.md) | Kiến trúc Portal | E1-E5 |
| [requirements-F-technical.md](requirements-F-technical.md) | Yêu cầu kỹ thuật nền tảng | F1-F3 |

### Phần G: Chi Tiết Rule Properties & Designer Screens (158 Rule Types)

| File | Nội Dung | Yêu Cầu |
|------|----------|----------|
| [requirements-G01-core-data-model.md](requirements-G01-core-data-model.md) | Core Data Model: Class, Property, Data Page | G1-G3 |
| [requirements-G02-process-workflow.md](requirements-G02-process-workflow.md) | Process & Workflow: CaseType, Flow, FlowAction, Activity | G4-G7 |
| [requirements-G03-decision-logic.md](requirements-G03-decision-logic.md) | Decision & Logic: DecisionTable, DecisionTree, When, Expression, MapValue | G8-G12 |
| [requirements-G04-data-transformation.md](requirements-G04-data-transformation.md) | Data Transformation: DataTransform, Trigger, OnChange, Index, CaseMatch | G13-G17 |
| [requirements-G05-user-interface.md](requirements-G05-user-interface.md) | User Interface: Section, Harness, Theme, Control, Navigation | G18-G22 |
| [requirements-G06-integration.md](requirements-G06-integration.md) | Integration: Connectors, Services, Mapping, Parsing | G23-G54 |
| [requirements-G07-security.md](requirements-G07-security.md) | Security: RBAC, ABAC, OIDC, OAuth, SAML | G55-G66 |
| [requirements-G08-remaining.md](requirements-G08-remaining.md) | Org, Admin, Background, UX, Reporting, AI, Case Mgmt | G67-G125 |
| [requirements-G09-extended-details.md](requirements-G09-extended-details.md) | Chi tiết mở rộng 33 Rule Types | G126-G158 |

### Phần H-N: Yêu Cầu Nền Tảng

| File | Nội Dung | Yêu Cầu |
|------|----------|----------|
| [requirements-H-clipboard.md](requirements-H-clipboard.md) | Clipboard & Data Virtualization | H1-H5 |
| [requirements-I-events.md](requirements-I-events.md) | Event-Driven Architecture | I1-I5 |
| [requirements-J-multi-tenancy.md](requirements-J-multi-tenancy.md) | Multi-Tenancy & Tenant Isolation | J1-J4 |
| [requirements-K-monitoring.md](requirements-K-monitoring.md) | Monitoring, Observability & Logging | K1-K5 |
| [requirements-L-error-handling.md](requirements-L-error-handling.md) | Error Handling & Resilience | L1-L6 |
| [requirements-M-testing.md](requirements-M-testing.md) | Testing Strategy | M1-M5 |
| [requirements-N-deployment.md](requirements-N-deployment.md) | Deployment & DevOps | N1-N5 |

### Phần O: Đặc Tả Production-Ready (20 Rule Types Quan Trọng Nhất)

| File | Nội Dung | Yêu Cầu |
|------|----------|----------|
| [requirements-O1-core-rules.md](requirements-O1-core-rules.md) | Class, Property, CaseType, Flow, DataPage | O1-O5 |
| [requirements-O2-decision-activity.md](requirements-O2-decision-activity.md) | DecisionTable, Activity, DataTransform, DecisionTree, When | O6-O10 |
| [requirements-O3-ui-process.md](requirements-O3-ui-process.md) | Section, Harness, FlowAction, SLA | O11-O14 |
| [requirements-O4-integration-comm.md](requirements-O4-integration-comm.md) | Correspondence, REST Connector, Property | O15-O16 |
"""
with open(os.path.join(D, 'requirements.md'), 'w', encoding='utf-8') as f:
    f.write(idx.strip()+'\n')
print(f"\\nDONE! {len(secs)} files + index. Backup: requirements-FULL-BACKUP.md")

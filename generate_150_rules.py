import json
import os

filepath = r"c:\projects\kotlin\PegaLikePlatform\.kiro\specs\bpm-platform-full\rule-meta-models.md"

groups = {
    "24. Integration Connectors (Expanded)": ["Rule-Connect-SAP", "Rule-Connect-File", "Rule-Connect-HTTP", "Rule-Connect-CMIS", "Rule-Connect-EJB", "Rule-Connect-Java", "Rule-Connect-HBase", "Rule-Connect-Cassandra", "Rule-Connect-OData", "Rule-Connect-JMS", "Rule-Connect-MQ", "Rule-Connect-dotNet"],
    "25. Integration Services (Expanded)": ["Rule-Service-SOAP", "Rule-Service-File", "Rule-Service-JMS", "Rule-Service-MQ", "Rule-Service-Email", "Rule-Service-HTTP", "Rule-Service-Java", "Rule-Service-EJB"],
    "26. Integration Mapping & Parsing": ["Rule-Map-Structured", "Rule-Map-XML", "Rule-Map-JSON", "Rule-Parse-Structured", "Rule-Parse-JSON", "Rule-Parse-Excel"],
    "27. Security Profiles & SSO": ["Rule-Security-KEK", "Rule-Security-OIDCProfile", "Rule-Security-OAuthProvider", "Rule-Security-SAMLAuthProfile", "Rule-Access-Setting", "Rule-Access-When", "Rule-Access-Attribute", "Rule-Access-Role-Name", "Rule-Access-Privilege"],
    "28. Case Management Entities": ["Rule-Obj-Ticket", "Rule-Obj-AttachResource", "Rule-Obj-Folder", "Rule-Obj-Cover", "Rule-Obj-WorkLink", "Rule-Obj-ActivityType", "Rule-Router-ToSkilledGroup", "Rule-Router-ToWorkbasket", "Rule-Router-ToWorklist", "Rule-Router-ToReportingManager", "Rule-Router-ToCaseWorker"],
    "29. System Administration & Topology": ["Rule-Admin-System", "Rule-Admin-System-Node", "Rule-Admin-RequestorPool", "Rule-Admin-RequestorType", "Rule-Admin-DB-Name", "Rule-Admin-Service-Package", "Rule-Admin-Dictionary", "Rule-Admin-Security-Dictionary", "Rule-Admin-Cert", "Rule-Admin-JNDI-Server", "Rule-Admin-JMS-Transport", "Rule-Admin-Email-Account", "Rule-Admin-MQ-Message", "Rule-Admin-MQ-Server", "Rule-Admin-Agent", "Rule-Admin-PurgeArchive"],
    "30. Next-Best-Action Decisioning": ["Rule-Decision-DecisionTree", "Rule-Decision-Scorecard", "Rule-Declare-Collection", "Rule-Decision-ContactPolicy", "Rule-Decision-Context", "Rule-Decision-PredictiveModel", "Rule-Decision-TextAnalyzer", "Rule-Decision-Outcome", "Rule-Decision-Proposition", "Rule-Decision-ChampionChallenger"],
    "31. UX Elements & Legacy Controls": ["Rule-UI-Portal", "Rule-UI-Skin", "Rule-UI-Component", "Rule-UI-Control", "Rule-HTML-Include", "Rule-UITemplate", "Rule-PortalSkin", "Rule-PortalHarness", "Rule-Message", "Rule-HTML-Fragment"],
    "32. Reporting & Master Data": ["Rule-Obj-ListView", "Rule-Obj-SummaryView", "Rule-Obj-Report-Shortcut", "Rule-Obj-DataPage", "Rule-Obj-Template", "Rule-Declare-Network", "Rule-Organization", "Rule-OrgDivision", "Rule-OrgUnit"],
    "33. App Studio & DevOps Pipelines": ["Rule-Deployment-Profile", "Rule-Deployment-Pipeline", "Rule-Admin-AgileStudio", "Rule-Admin-Story", "Rule-Admin-Epic", "Rule-Admin-Environment", "Rule-Admin-Release", "Rule-Admin-Task", "Rule-Admin-Bug", "Rule-RuleTest-Suite", "Rule-RuleTest-Step", "Rule-Admin-RuleResolution", "Rule-Admin-CacheProfile"]
}

def generate_json(rule_type):
    data = {
        "ruleType": rule_type,
        "name": f"Example{rule_type.split('-')[-1]}",
    }
    
    cat = rule_type.split('-')[1] if len(rule_type.split('-')) > 1 else ""
    
    if cat == "Connect":
        data.update({"endpointURL": "https://api.system.local/auto", "timeoutMs": 5000, "authProfile": "SystemAuth"})
    elif cat == "Service":
        data.update({"servicePackage": "APIv1", "primaryPageClass": "Work-", "activityName": "ProcessService"})
    elif cat == "Admin":
        data.update({"description": "System admin configuration item", "status": "ACTIVE"})
    elif cat == "Decision":
        data.update({"context": "CustomerData", "output": "PropensityScore", "fallback": 0.0})
    else:
        data.update({"description": f"Auto-generated payload for {rule_type}", "appliesTo": "Work-", "isActive": True})
        
    return json.dumps(data, indent=2)

try:
    with open(filepath, "a", encoding="utf-8") as f:
        for group_name, rule_list in groups.items():
            f.write(f"\n---\n\n## {group_name}\n\n")
            for i, rule_type in enumerate(rule_list):
                f.write(f"### {group_name.split('.')[0]}.{i+1} `{rule_type}`\n")
                f.write("```json\n")
                f.write(generate_json(rule_type) + "\n")
                f.write("```\n\n")
    print(f"Success: Added {sum(len(l) for l in groups.values())} rule types.")
except Exception as e:
    print(f"Error: {e}")

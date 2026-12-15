export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-873" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-873-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.residentialelderlydisabledcare" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic873" as const;
export const ONTOLOGY_DISPLAY_NAME = "Elderly Care Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for residential care facilities serving elderly and disabled residents, governed by a staged-approval pipeline with hard safety invariants." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/residential-elderly-disabled-care-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResidentRecord": "residentId",
  "CareProposal": "proposalId",
  "GovernorDecision": "decisionId",
  "CarePhase": "phaseId",
  "AdvisorAssessment": "assessmentId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "submit-care-proposal": {
    "objectType": "CareProposal",
    "primaryKey": "proposalId"
  },
  "record-advisor-assessment": {
    "objectType": "AdvisorAssessment",
    "primaryKey": "assessmentId"
  },
  "issue-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "advance-care-phase": {
    "objectType": "CarePhase",
    "primaryKey": "phaseId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

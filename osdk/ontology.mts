import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objResidentRecord = defineObject({
  apiName: "ResidentRecord",
  displayName: "Resident Record",
  pluralDisplayName: "Resident Records",
  description: "A registered individual living in the residential care facility, verified and tracked for care coordination.",
  primaryKeyPropertyApiName: "residentId",
  titlePropertyApiName: "residentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    residentId: str(),
    givenName: str(),
    familyName: str(),
    dateOfAdmission: ts(),
    isVerified: bool(),
    careLevel: int(),
    hasDisability: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareProposal = defineObject({
  apiName: "CareProposal",
  displayName: "Care Proposal",
  pluralDisplayName: "Care Proposals",
  description: "A proposed coordination action (care note, visit scheduling, supply request, shift proposal, or safety flag) submitted by the actor for governor review.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposalType: str(),
    effect: str(),
    submittedAt: ts(),
    confidenceScore: dbl(),
    isSafetyConcern: bool(),
    residentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "The structured outcome of the governor pipeline: approve, hold, or escalate a care proposal.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    decidedAt: ts(),
    residentVerified: bool(),
    effectIsPropose: bool(),
    scopeExcluded: bool(),
    rationale: str(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarePhase = defineObject({
  apiName: "CarePhase",
  displayName: "Care Phase",
  pluralDisplayName: "Care Phases",
  description: "A staged rollout phase (0-3) controlling which proposal types are permitted and whether auto-commit is active.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseNumber: int(),
    phaseLabel: str(),
    autoCommitEnabled: bool(),
    activatedAt: ts(),
    allowedProposalTypes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorAssessment = defineObject({
  apiName: "AdvisorAssessment",
  displayName: "Advisor Assessment",
  pluralDisplayName: "Advisor Assessments",
  description: "An advisory evaluation produced by the advisor actor before the governor reviews a proposal.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    recommendation: str(),
    confidenceScore: dbl(),
    assessedAt: ts(),
    notes: str(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record of a governance event for traceability and compliance.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    occurredAt: ts(),
    actorId: str(),
    payloadHash: str(),
    decisionId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkResidentProposals = defineLink({
  apiName: "residentProposals",
  one: {
    object: objResidentRecord,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareProposal,
    metadata: {
      apiName: "resident",
      displayName: "resident",
      pluralDisplayName: "resident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "residentId",
});

export const linkProposalGovernorDecision = defineLink({
  apiName: "proposalGovernorDecision",
  one: {
    object: objCareProposal,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkProposalAdvisorAssessment = defineLink({
  apiName: "proposalAdvisorAssessment",
  one: {
    object: objCareProposal,
    metadata: {
      apiName: "advisorAssessments",
      displayName: "advisorAssessments",
      pluralDisplayName: "advisorAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisorAssessment,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkGovernorDecisionLedgerEntries = defineLink({
  apiName: "governorDecisionLedgerEntries",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governorDecision",
      displayName: "governorDecision",
      pluralDisplayName: "governorDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkCarePhaseLedgerEntries = defineLink({
  apiName: "carePhaseLedgerEntries",
  one: {
    object: objCarePhase,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "carePhase",
      displayName: "carePhase",
      pluralDisplayName: "carePhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionSubmitCareProposal = defineCreateObjectAction({
  objectType: objCareProposal,
  apiName: "submit-care-proposal",
  displayName: "Submit Care Proposal",
  description: "Creates a new care proposal with effect 'propose' for governor review. Validates that the proposal type is within the closed allowlist.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposalType: reqStr(),
    effect: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAdvisorAssessment = defineCreateObjectAction({
  objectType: objAdvisorAssessment,
  apiName: "record-advisor-assessment",
  displayName: "Record Advisor Assessment",
  description: "Logs an advisor evaluation against a pending care proposal, producing a recommendation and confidence score before governor review.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    recommendation: reqStr(),
    confidenceScore: reqDbl(),
    assessedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "issue-governor-decision",
  displayName: "Issue Governor Decision",
  description: "Executes the three hard governor checks (resident verified, effect is propose, scope exclusion) and records the final outcome: commit, hold, or escalate.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    decidedAt: reqTs(),
    residentVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCarePhase = defineCreateObjectAction({
  objectType: objCarePhase,
  apiName: "advance-care-phase",
  displayName: "Advance Care Phase",
  description: "Transitions the system to the next rollout phase (0→1→2→3), updating allowed proposal types and auto-commit eligibility.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseNumber: reqInt(),
    phaseLabel: reqStr(),
    autoCommitEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger capturing a governance event for traceability and compliance reporting.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    occurredAt: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

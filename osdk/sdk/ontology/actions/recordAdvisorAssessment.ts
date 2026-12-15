import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAdvisorAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recommendation: {
      displayName: 'Recommendation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Logs an advisor evaluation against a pending care proposal, producing a recommendation and confidence score before governor review.
   */
  export interface Params {
    readonly assessedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recommendation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs an advisor evaluation against a pending care proposal, producing a recommendation and confidence score before governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAdvisorAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAdvisorAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs an advisor evaluation against a pending care proposal, producing a recommendation and confidence score before governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessedAt
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"string">} recommendation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAdvisorAssessment extends ActionDefinition<recordAdvisorAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAdvisorAssessment';
    description: 'Logs an advisor evaluation against a pending care proposal, producing a recommendation and confidence score before governor review.';
    displayName: 'Record Advisor Assessment';
    modifiedEntities: {
      AdvisorAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAdvisorAssessment.ParamsDefinition;
    rid: 'ri.action.record-advisor-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-advisor-assessment';

    signatures: recordAdvisorAssessment.Signatures;
  };
  apiName: 'recordAdvisorAssessment';
  type: 'action';
  unsanitizedApiName: 'record-advisor-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAdvisorAssessment: recordAdvisorAssessment = {
  apiName: 'recordAdvisorAssessment',
  type: 'action',
  unsanitizedApiName: 'record-advisor-assessment',
  osdkMetadata: $osdkMetadata,
};

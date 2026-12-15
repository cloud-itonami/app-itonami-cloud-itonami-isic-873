import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceCarePhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activatedAt: {
      displayName: 'ActivatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    allowedProposalTypes: {
      displayName: 'AllowedProposalTypes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    autoCommitEnabled: {
      displayName: 'AutoCommitEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseLabel: {
      displayName: 'PhaseLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseNumber: {
      displayName: 'PhaseNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Transitions the system to the next rollout phase (0→1→2→3), updating allowed proposal types and auto-commit eligibility.
   */
  export interface Params {
    readonly activatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly allowedProposalTypes?: ActionParam.PrimitiveType<'string'> | null;

    readonly autoCommitEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phaseId: ActionParam.PrimitiveType<'string'>;

    readonly phaseLabel: ActionParam.PrimitiveType<'string'>;

    readonly phaseNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions the system to the next rollout phase (0→1→2→3), updating allowed proposal types and auto-commit eligibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceCarePhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceCarePhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions the system to the next rollout phase (0→1→2→3), updating allowed proposal types and auto-commit eligibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [allowedProposalTypes]
 * @param {ActionParam.PrimitiveType<"boolean">} autoCommitEnabled
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} phaseId
 * @param {ActionParam.PrimitiveType<"string">} phaseLabel
 * @param {ActionParam.PrimitiveType<"integer">} phaseNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceCarePhase extends ActionDefinition<advanceCarePhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceCarePhase';
    description: 'Transitions the system to the next rollout phase (0→1→2→3), updating allowed proposal types and auto-commit eligibility.';
    displayName: 'Advance Care Phase';
    modifiedEntities: {
      CarePhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceCarePhase.ParamsDefinition;
    rid: 'ri.action.advance-care-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-care-phase';

    signatures: advanceCarePhase.Signatures;
  };
  apiName: 'advanceCarePhase';
  type: 'action';
  unsanitizedApiName: 'advance-care-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceCarePhase: advanceCarePhase = {
  apiName: 'advanceCarePhase',
  type: 'action',
  unsanitizedApiName: 'advance-care-phase',
  osdkMetadata: $osdkMetadata,
};

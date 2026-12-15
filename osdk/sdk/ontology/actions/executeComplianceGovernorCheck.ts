import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeComplianceGovernorCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkType: {
      displayName: 'CheckType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceCompleteness: {
      displayName: 'EvidenceCompleteness';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isHardCheck: {
      displayName: 'IsHardCheck';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    result: {
      displayName: 'Result';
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
   * Runs a single governor check (spec-basis, evidence-incomplete, or eu-establishment-missing) against the application's current state and records the result.
   */
  export interface Params {
    readonly checkType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceCompleteness?: ActionParam.PrimitiveType<'double'> | null;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHardCheck: ActionParam.PrimitiveType<'boolean'>;

    readonly result: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a single governor check (spec-basis, evidence-incomplete, or eu-establishment-missing) against the application's current state and records the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeComplianceGovernorCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeComplianceGovernorCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a single governor check (spec-basis, evidence-incomplete, or eu-establishment-missing) against the application's current state and records the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [evidenceCompleteness]
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isHardCheck
 * @param {ActionParam.PrimitiveType<"string">} result
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeComplianceGovernorCheck extends ActionDefinition<executeComplianceGovernorCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeComplianceGovernorCheck';
    description: "Runs a single governor check (spec-basis, evidence-incomplete, or eu-establishment-missing) against the application's current state and records the result.";
    displayName: 'Execute Compliance Governor Check';
    modifiedEntities: {
      ComplianceGovernorCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: executeComplianceGovernorCheck.ParamsDefinition;
    rid: 'ri.action.execute-compliance-governor-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-compliance-governor-check';

    signatures: executeComplianceGovernorCheck.Signatures;
  };
  apiName: 'executeComplianceGovernorCheck';
  type: 'action';
  unsanitizedApiName: 'execute-compliance-governor-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeComplianceGovernorCheck: executeComplianceGovernorCheck = {
  apiName: 'executeComplianceGovernorCheck',
  type: 'action',
  unsanitizedApiName: 'execute-compliance-governor-check',
  osdkMetadata: $osdkMetadata,
};

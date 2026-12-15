import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateGovernorContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractName: {
      displayName: 'ContractName';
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
      nullable: true;
      type: 'string';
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
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ruleCount: {
      displayName: 'RuleCount';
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
    violationThreshold: {
      displayName: 'ViolationThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Runs the governor contract evaluation against a market-entry entity, updating the lastEvaluatedAt timestamp and flagging violations.
   */
  export interface Params {
    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly contractName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastEvaluatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ruleCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationThreshold?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the governor contract evaluation against a market-entry entity, updating the lastEvaluatedAt timestamp and flagging violations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateGovernorContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateGovernorContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the governor contract evaluation against a market-entry entity, updating the lastEvaluatedAt timestamp and flagging violations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"string">} contractName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforced]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastEvaluatedAt
 * @param {ActionParam.PrimitiveType<"integer">} ruleCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [violationThreshold]
 */
export interface evaluateGovernorContract extends ActionDefinition<evaluateGovernorContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateGovernorContract';
    description: 'Runs the governor contract evaluation against a market-entry entity, updating the lastEvaluatedAt timestamp and flagging violations.';
    displayName: 'Evaluate Governor Contract';
    modifiedEntities: {
      ZafGovernorContract: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateGovernorContract.ParamsDefinition;
    rid: 'ri.action.evaluate-governor-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-governor-contract';

    signatures: evaluateGovernorContract.Signatures;
  };
  apiName: 'evaluateGovernorContract';
  type: 'action';
  unsanitizedApiName: 'evaluate-governor-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateGovernorContract: evaluateGovernorContract = {
  apiName: 'evaluateGovernorContract',
  type: 'action',
  unsanitizedApiName: 'evaluate-governor-contract',
  osdkMetadata: $osdkMetadata,
};

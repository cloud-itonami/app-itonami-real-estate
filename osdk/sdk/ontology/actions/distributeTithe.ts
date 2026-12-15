import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace distributeTithe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    distributedAt: {
      displayName: 'DistributedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    distributionTxHash: {
      displayName: 'DistributionTxHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    sourceSettlementId: {
      displayName: 'SourceSettlementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    titheAmountUsdc: {
      displayName: 'TitheAmountUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Executes the constitutional 10% Public-Fund tithe split from a confirmed settlement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly distributedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly distributionTxHash: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourceSettlementId: ActionParam.PrimitiveType<'string'>;

    readonly titheAmountUsdc: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the constitutional 10% Public-Fund tithe split from a confirmed settlement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: distributeTithe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<distributeTithe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the constitutional 10% Public-Fund tithe split from a confirmed settlement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [distributedAt]
 * @param {ActionParam.PrimitiveType<"string">} distributionTxHash
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} sourceSettlementId
 * @param {ActionParam.PrimitiveType<"double">} titheAmountUsdc
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface distributeTithe extends ActionDefinition<distributeTithe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'distributeTithe';
    description: 'Executes the constitutional 10% Public-Fund tithe split from a confirmed settlement.';
    displayName: 'Distribute Constitutional Tithe';
    modifiedEntities: {
      TitheDistribution: {
        created: true;
        modified: false;
      };
    };
    parameters: distributeTithe.ParamsDefinition;
    rid: 'ri.action.distribute-tithe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'distribute-tithe';

    signatures: distributeTithe.Signatures;
  };
  apiName: 'distributeTithe';
  type: 'action';
  unsanitizedApiName: 'distribute-tithe';
  osdkMetadata: typeof $osdkMetadata;
}

export const distributeTithe: distributeTithe = {
  apiName: 'distributeTithe',
  type: 'action',
  unsanitizedApiName: 'distribute-tithe',
  osdkMetadata: $osdkMetadata,
};

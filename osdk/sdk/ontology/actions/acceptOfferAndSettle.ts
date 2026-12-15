import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acceptOfferAndSettle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    depositAmountUsdc: {
      displayName: 'DepositAmountUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    netAmountUsdc: {
      displayName: 'NetAmountUsdc';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    settlementTxHash: {
      displayName: 'SettlementTxHash';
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
   * Accepts a pending offer and triggers on-chain earnest deposit settlement via TitheRouter on Base L2.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly depositAmountUsdc: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly netAmountUsdc?: ActionParam.PrimitiveType<'double'> | null;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly settlementTxHash: ActionParam.PrimitiveType<'string'>;

    readonly titheAmountUsdc: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Accepts a pending offer and triggers on-chain earnest deposit settlement via TitheRouter on Base L2.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acceptOfferAndSettle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acceptOfferAndSettle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Accepts a pending offer and triggers on-chain earnest deposit settlement via TitheRouter on Base L2.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} depositAmountUsdc
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [netAmountUsdc]
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} settlementTxHash
 * @param {ActionParam.PrimitiveType<"double">} titheAmountUsdc
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acceptOfferAndSettle extends ActionDefinition<acceptOfferAndSettle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acceptOfferAndSettle';
    description: 'Accepts a pending offer and triggers on-chain earnest deposit settlement via TitheRouter on Base L2.';
    displayName: 'Accept Offer and Initiate Settlement';
    modifiedEntities: {
      EarnestDepositSettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: acceptOfferAndSettle.ParamsDefinition;
    rid: 'ri.action.accept-offer-and-settle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'accept-offer-and-settle';

    signatures: acceptOfferAndSettle.Signatures;
  };
  apiName: 'acceptOfferAndSettle';
  type: 'action';
  unsanitizedApiName: 'accept-offer-and-settle';
  osdkMetadata: typeof $osdkMetadata;
}

export const acceptOfferAndSettle: acceptOfferAndSettle = {
  apiName: 'acceptOfferAndSettle',
  type: 'action',
  unsanitizedApiName: 'accept-offer-and-settle',
  osdkMetadata: $osdkMetadata,
};

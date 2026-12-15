import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitPurchaseOffer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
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
    offerAmountUsdc: {
      displayName: 'OfferAmountUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    offerStatus: {
      displayName: 'OfferStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Submits a new purchase offer against a property listing, setting status to pending.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly offerAmountUsdc: ActionParam.PrimitiveType<'double'>;

    readonly offerStatus: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a new purchase offer against a property listing, setting status to pending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitPurchaseOffer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitPurchaseOffer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a new purchase offer against a property listing, setting status to pending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} offerAmountUsdc
 * @param {ActionParam.PrimitiveType<"string">} offerStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitPurchaseOffer extends ActionDefinition<submitPurchaseOffer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitPurchaseOffer';
    description: 'Submits a new purchase offer against a property listing, setting status to pending.';
    displayName: 'Submit Purchase Offer';
    modifiedEntities: {
      PurchaseOffer: {
        created: true;
        modified: false;
      };
    };
    parameters: submitPurchaseOffer.ParamsDefinition;
    rid: 'ri.action.submit-purchase-offer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-purchase-offer';

    signatures: submitPurchaseOffer.Signatures;
  };
  apiName: 'submitPurchaseOffer';
  type: 'action';
  unsanitizedApiName: 'submit-purchase-offer';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitPurchaseOffer: submitPurchaseOffer = {
  apiName: 'submitPurchaseOffer',
  type: 'action',
  unsanitizedApiName: 'submit-purchase-offer',
  osdkMetadata: $osdkMetadata,
};

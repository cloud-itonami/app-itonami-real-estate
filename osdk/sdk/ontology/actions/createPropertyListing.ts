import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createPropertyListing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    askingPriceUsdc: {
      displayName: 'AskingPriceUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    buildingAreaSquareMeters: {
      displayName: 'BuildingAreaSquareMeters';
      multiplicity: false;
      nullable: true;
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
    isListed: {
      displayName: 'IsListed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    landAreaSquareMeters: {
      displayName: 'LandAreaSquareMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    listedAt: {
      displayName: 'ListedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    listingTitle: {
      displayName: 'ListingTitle';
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
   * Creates a new property listing record in the ontology with initial asking price and area measurements.
   */
  export interface Params {
    readonly askingPriceUsdc: ActionParam.PrimitiveType<'double'>;

    readonly buildingAreaSquareMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isListed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly landAreaSquareMeters: ActionParam.PrimitiveType<'double'>;

    readonly listedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly listingTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new property listing record in the ontology with initial asking price and area measurements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createPropertyListing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createPropertyListing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new property listing record in the ontology with initial asking price and area measurements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} askingPriceUsdc
 * @param {ActionParam.PrimitiveType<"double">} [buildingAreaSquareMeters]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isListed]
 * @param {ActionParam.PrimitiveType<"double">} landAreaSquareMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [listedAt]
 * @param {ActionParam.PrimitiveType<"string">} listingTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createPropertyListing extends ActionDefinition<createPropertyListing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createPropertyListing';
    description: 'Creates a new property listing record in the ontology with initial asking price and area measurements.';
    displayName: 'Create Property Listing';
    modifiedEntities: {
      PropertyListing: {
        created: true;
        modified: false;
      };
    };
    parameters: createPropertyListing.ParamsDefinition;
    rid: 'ri.action.create-property-listing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-property-listing';

    signatures: createPropertyListing.Signatures;
  };
  apiName: 'createPropertyListing';
  type: 'action';
  unsanitizedApiName: 'create-property-listing';
  osdkMetadata: typeof $osdkMetadata;
}

export const createPropertyListing: createPropertyListing = {
  apiName: 'createPropertyListing',
  type: 'action',
  unsanitizedApiName: 'create-property-listing',
  osdkMetadata: $osdkMetadata,
};

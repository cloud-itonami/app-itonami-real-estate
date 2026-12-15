import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PurchaseOffer } from './PurchaseOffer.js';
import type { LandRightsRecord } from './LandRightsRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PropertyListing {
  export type PropertyKeys =
    | 'askingPriceUsdc'
    | 'buildingAreaSquareMeters'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isListed'
    | 'landAreaSquareMeters'
    | 'listedAt'
    | 'listingTitle'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly landRightsRecords: LandRightsRecord.ObjectSet;
    readonly offers: PurchaseOffer.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AskingPriceUsdc'
     */
    readonly askingPriceUsdc: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BuildingAreaSquareMeters'
     */
    readonly buildingAreaSquareMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsListed'
     */
    readonly isListed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LandAreaSquareMeters'
     */
    readonly landAreaSquareMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListedAt'
     */
    readonly listedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListingTitle'
     */
    readonly listingTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PropertyListing, PropertyListing.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PropertyListing.Props = keyof PropertyListing.Props,
  > = $Osdk.Instance<PropertyListing, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PropertyListing.Props = keyof PropertyListing.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PropertyListing extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PropertyListing';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PropertyListing.ObjectSet;
    props: PropertyListing.Props;
    linksType: PropertyListing.Links;
    strictProps: PropertyListing.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PropertyListing';
    description: 'An AT PDS record representing a listed real-estate property available for purchase or lease.';
    displayName: 'Property Listing';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      landRightsRecords: $ObjectMetadata.Link<LandRightsRecord, true>;
      offers: $ObjectMetadata.Link<PurchaseOffer, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AskingPriceUsdc'
       */
      askingPriceUsdc: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BuildingAreaSquareMeters'
       */
      buildingAreaSquareMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsListed'
       */
      isListed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LandAreaSquareMeters'
       */
      landAreaSquareMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListedAt'
       */
      listedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListingTitle'
       */
      listingTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PropertyListing';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PropertyListing = {
  type: 'object',
  apiName: 'PropertyListing',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PropertyListing',
  },
} satisfies PropertyListing & { internalDoNotUseMetadata: { rid: string } } as PropertyListing;

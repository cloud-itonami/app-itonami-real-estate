import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-real-estate under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPropertyListing = defineObject({
  apiName: "PropertyListing",
  displayName: "Property Listing",
  pluralDisplayName: "Property Listings",
  description: "An AT PDS record representing a listed real-estate property available for purchase or lease.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    listingTitle: str(),
    askingPriceUsdc: dbl(),
    landAreaSquareMeters: dbl(),
    buildingAreaSquareMeters: dbl(),
    isListed: bool(),
    listedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPurchaseOffer = defineObject({
  apiName: "PurchaseOffer",
  displayName: "Purchase Offer",
  pluralDisplayName: "Purchase Offers",
  description: "An AT PDS record representing a buyer's offer to purchase a listed property.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    offerAmountUsdc: dbl(),
    offerStatus: str(),
    submittedAt: ts(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEarnestDepositSettlement = defineObject({
  apiName: "EarnestDepositSettlement",
  displayName: "Earnest Deposit Settlement",
  pluralDisplayName: "Earnest Deposit Settlements",
  description: "An on-chain settlement record for the earnest deposit of an accepted offer, routed via TitheRouter on Base L2.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    depositAmountUsdc: dbl(),
    settlementTxHash: str(),
    titheAmountUsdc: dbl(),
    netAmountUsdc: dbl(),
    settledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLandRightsRecord = defineObject({
  apiName: "LandRightsRecord",
  displayName: "Land Rights Record",
  pluralDisplayName: "Land Rights Records",
  description: "An AT PDS record documenting land-rights attribution and title history for a property.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rightsHolderId: str(),
    registrationDate: ts(),
    isTransferable: bool(),
    titleChainDepth: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTitheDistribution = defineObject({
  apiName: "TitheDistribution",
  displayName: "Tithe Distribution",
  pluralDisplayName: "Tithe Distributions",
  description: "An on-chain record tracking the constitutional 10% Public-Fund tithe split from a settlement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceSettlementId: str(),
    titheAmountUsdc: dbl(),
    distributionTxHash: str(),
    distributedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkListingHasOffer = defineLink({
  apiName: "listingHasOffer",
  one: {
    object: objPropertyListing,
    metadata: {
      apiName: "offers",
      displayName: "offers",
      pluralDisplayName: "offers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPurchaseOffer,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOfferHasSettlement = defineLink({
  apiName: "offerHasSettlement",
  one: {
    object: objPurchaseOffer,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEarnestDepositSettlement,
    metadata: {
      apiName: "offer",
      displayName: "offer",
      pluralDisplayName: "offer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkListingHasLandRights = defineLink({
  apiName: "listingHasLandRights",
  one: {
    object: objPropertyListing,
    metadata: {
      apiName: "landRightsRecords",
      displayName: "landRightsRecords",
      pluralDisplayName: "landRightsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLandRightsRecord,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementHasTitheDistribution = defineLink({
  apiName: "settlementHasTitheDistribution",
  one: {
    object: objEarnestDepositSettlement,
    metadata: {
      apiName: "titheDistributions",
      displayName: "titheDistributions",
      pluralDisplayName: "titheDistributions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTitheDistribution,
    metadata: {
      apiName: "settlement",
      displayName: "settlement",
      pluralDisplayName: "settlement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreatePropertyListing = defineCreateObjectAction({
  objectType: objPropertyListing,
  apiName: "create-property-listing",
  displayName: "Create Property Listing",
  description: "Creates a new property listing record in the ontology with initial asking price and area measurements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    listingTitle: reqStr(),
    askingPriceUsdc: reqDbl(),
    landAreaSquareMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitPurchaseOffer = defineCreateObjectAction({
  objectType: objPurchaseOffer,
  apiName: "submit-purchase-offer",
  displayName: "Submit Purchase Offer",
  description: "Submits a new purchase offer against a property listing, setting status to pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    offerAmountUsdc: reqDbl(),
    offerStatus: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcceptOfferAndSettle = defineCreateObjectAction({
  objectType: objEarnestDepositSettlement,
  apiName: "accept-offer-and-settle",
  displayName: "Accept Offer and Initiate Settlement",
  description: "Accepts a pending offer and triggers on-chain earnest deposit settlement via TitheRouter on Base L2.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    depositAmountUsdc: reqDbl(),
    settlementTxHash: reqStr(),
    titheAmountUsdc: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDistributeTithe = defineCreateObjectAction({
  objectType: objTitheDistribution,
  apiName: "distribute-tithe",
  displayName: "Distribute Constitutional Tithe",
  description: "Executes the constitutional 10% Public-Fund tithe split from a confirmed settlement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceSettlementId: reqStr(),
    titheAmountUsdc: reqDbl(),
    distributionTxHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterLandRights = defineCreateObjectAction({
  objectType: objLandRightsRecord,
  apiName: "register-land-rights",
  displayName: "Register Land Rights",
  description: "Registers or updates a land-rights attribution record linked to a property listing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rightsHolderId: reqStr(),
    registrationDate: reqTs(),
    isTransferable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

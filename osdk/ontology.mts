import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPropertyListing = defineObject({
  apiName: "PropertyListing",
  displayName: "Property Listing",
  pluralDisplayName: "Property Listings",
  description: "A real-estate property listing record containing location, pricing, and status metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    listingTitle: str(),
    address: str(),
    askingPriceUsdc: dbl(),
    landAreaSquareMeters: dbl(),
    buildingAreaSquareMeters: dbl(),
    isListed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPurchaseOffer = defineObject({
  apiName: "PurchaseOffer",
  displayName: "Purchase Offer",
  pluralDisplayName: "Purchase Offers",
  description: "A buyer's offer to purchase a listed property, tracked through acceptance and settlement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    offerAmountUsdc: dbl(),
    earnestDepositUsdc: dbl(),
    isAccepted: bool(),
    submittedAt: ts(),
    acceptedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLandRightsRecord = defineObject({
  apiName: "LandRightsRecord",
  displayName: "Land Rights Record",
  pluralDisplayName: "Land Rights Records",
  description: "On-chain land-rights registration record tied to a specific property parcel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    parcelId: str(),
    holderAddress: str(),
    registrationTxHash: str(),
    isRegistered: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEarnestDepositSettlement = defineObject({
  apiName: "EarnestDepositSettlement",
  displayName: "Earnest Deposit Settlement",
  pluralDisplayName: "Earnest Deposit Settlements",
  description: "On-chain settlement record for an accepted offer's earnest deposit via ERC-4337 on Base L2.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementTxHash: str(),
    settledAmountUsdc: dbl(),
    titheAmountUsdc: dbl(),
    isSettled: bool(),
    settledAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTitheDistribution = defineObject({
  apiName: "TitheDistribution",
  displayName: "Tithe Distribution",
  pluralDisplayName: "Tithe Distributions",
  description: "Record of the constitutional 10% tithe distribution routed through TitheRouter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    distributionTxHash: str(),
    titheUsdc: dbl(),
    publicFundAddress: str(),
    isDistributed: bool(),
    distributedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasPurchaseOffer = defineLink({
  apiName: "hasPurchaseOffer",
  one: {
    object: objPropertyListing,
    metadata: {
      apiName: "purchaseOffers",
      displayName: "purchaseOffers",
      pluralDisplayName: "purchaseOffers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPurchaseOffer,
    metadata: {
      apiName: "parentListing",
      displayName: "parentListing",
      pluralDisplayName: "parentListing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoversLandRights = defineLink({
  apiName: "coversLandRights",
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
      apiName: "parentListing",
      displayName: "parentListing",
      pluralDisplayName: "parentListing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlesEarnestDeposit = defineLink({
  apiName: "settlesEarnestDeposit",
  one: {
    object: objPurchaseOffer,
    metadata: {
      apiName: "earnestDepositSettlements",
      displayName: "earnestDepositSettlements",
      pluralDisplayName: "earnestDepositSettlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEarnestDepositSettlement,
    metadata: {
      apiName: "parentOffer",
      displayName: "parentOffer",
      pluralDisplayName: "parentOffer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoutesTithe = defineLink({
  apiName: "routesTithe",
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
      apiName: "parentSettlement",
      displayName: "parentSettlement",
      pluralDisplayName: "parentSettlement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "realEstateListingsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "realEstateListingsGovernedRecords",
      displayName: "realEstateListingsGovernedRecords",
      pluralDisplayName: "realEstateListingsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPropertyListing,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "realEstateListingsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "realEstateListingsDomainItems",
      displayName: "realEstateListingsDomainItems",
      pluralDisplayName: "realEstateListingsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPropertyListing,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreatePropertyListing = defineCreateObjectAction({
  objectType: objPropertyListing,
  apiName: "create-property-listing",
  displayName: "Create Property Listing",
  description: "Registers a new property listing with address, pricing, and area metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    listingTitle: reqStr(),
    address: reqStr(),
    askingPriceUsdc: reqDbl(),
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
  description: "Submits a buyer's offer against a listed property with offer amount and earnest deposit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    offerAmountUsdc: reqDbl(),
    earnestDepositUsdc: reqDbl(),
    isAccepted: reqBool(),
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
  description: "Initiates on-chain land-rights registration for a property parcel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    parcelId: reqStr(),
    holderAddress: reqStr(),
    registrationTxHash: reqStr(),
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
  displayName: "Accept Offer and Settle",
  description: "Accepts a purchase offer and triggers on-chain earnest-deposit settlement via ERC-4337.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementTxHash: reqStr(),
    settledAmountUsdc: reqDbl(),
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
  displayName: "Distribute Tithe",
  description: "Routes the constitutional 10% tithe from a settlement to the Public-Fund treasury.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    distributionTxHash: reqStr(),
    titheUsdc: reqDbl(),
    publicFundAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

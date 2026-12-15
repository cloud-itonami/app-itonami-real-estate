export const REPO_FULL_NAME = "cloud-itonami/app-itonami-real-estate" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-real-estate-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.realestatelistings" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRealEstate" as const;
export const ONTOLOGY_DISPLAY_NAME = "Real Estate Property & Land-Rights Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for real-estate property listings, purchase offers, on-chain earnest-deposit settlement, and tithe distribution within the Itonami global land-rights data management system." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/real-estate-listings-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PropertyListing": "entityId",
  "PurchaseOffer": "entityId",
  "EarnestDepositSettlement": "entityId",
  "LandRightsRecord": "entityId",
  "TitheDistribution": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-property-listing": {
    "objectType": "PropertyListing",
    "primaryKey": "entityId"
  },
  "submit-purchase-offer": {
    "objectType": "PurchaseOffer",
    "primaryKey": "entityId"
  },
  "accept-offer-and-settle": {
    "objectType": "EarnestDepositSettlement",
    "primaryKey": "entityId"
  },
  "distribute-tithe": {
    "objectType": "TitheDistribution",
    "primaryKey": "entityId"
  },
  "register-land-rights": {
    "objectType": "LandRightsRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

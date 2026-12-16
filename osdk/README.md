<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-real-estate — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-real-estate-v1`
- **Display Name**: Real Estate Property & Land Rights
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `realEstateListingsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `realEstateListingsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `PropertyListing` (PK: `entityId`) — A real-estate property listing record containing location, pricing, and status metadata.
- `PurchaseOffer` (PK: `entityId`) — A buyer's offer to purchase a listed property, tracked through acceptance and settlement.
- `LandRightsRecord` (PK: `entityId`) — On-chain land-rights registration record tied to a specific property parcel.
- `EarnestDepositSettlement` (PK: `entityId`) — On-chain settlement record for an accepted offer's earnest deposit via ERC-4337 on Base L2.
- `TitheDistribution` (PK: `entityId`) — Record of the constitutional 10% tithe distribution routed through TitheRouter.

<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hikari — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hikari-v1`
- **Display Name**: Hikari Energy Generation Tier-B Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hikariEnergyTierBToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hikariEnergyTierBToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `GenerationRecord` (PK: `entityId`) — Immutable record of energy output from a renewable generation source, bound to a specific parcel and time window.
- `MicrogridNode` (PK: `entityId`) — A physical or logical node within the grid-edge microgrid topology, representing a connection point for generation, storage, or load.
- `ConsumptionAuditRecord` (PK: `entityId`) — Audit trail of energy consumption against the L2 Sustenance Tier threshold (≥3 kWh/day per adherent).
- `InstallAttestation` (PK: `entityId`) — Formal attestation that a renewable energy installation has been completed and verified against constitutional invariants.
- `ParcelEnergyAttestation` (PK: `entityId`) — Attestation binding a specific land parcel to its energy generation and consumption profile.
- `SilenEnergyReview` (PK: `entityId`) — Review record for silicon Wave 2 fab partial load allocation under the Hikari energy distribution framework.

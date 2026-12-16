export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hikari" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hikari-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hikarienergytierb" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHikari" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hikari Energy Generation Tier-B Ontology" as const;
export const ONTOLOGY_SUMMARY = "Distributed renewable energy ontology for the Hikari actor covering solar PV, geothermal micro, storage, grid-edge microgrid, and consumption audit records under constitutional invariants G4 (no nucle" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hikariEnergyTierBToRepositoryAnchor",
    "fromObject": "GenerationRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hikariEnergyTierBToCanonicalParent",
    "fromObject": "GenerationRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/hikari-energy-tier-b-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GenerationRecord": "entityId",
  "MicrogridNode": "entityId",
  "ConsumptionAuditRecord": "entityId",
  "InstallAttestation": "entityId",
  "ParcelEnergyAttestation": "entityId",
  "SilenEnergyReview": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-generation-output": {
    "objectType": "GenerationRecord",
    "primaryKey": "entityId"
  },
  "attest-installation": {
    "objectType": "InstallAttestation",
    "primaryKey": "entityId"
  },
  "file-consumption-audit": {
    "objectType": "ConsumptionAuditRecord",
    "primaryKey": "entityId"
  },
  "register-parcel-attestation": {
    "objectType": "ParcelEnergyAttestation",
    "primaryKey": "entityId"
  },
  "conduct-silen-review": {
    "objectType": "SilenEnergyReview",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

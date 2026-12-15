export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hikari" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hikari-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hikarienergytierb" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHikari" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hikari Energy Generation Tier-B Ontology" as const;
export const ONTOLOGY_SUMMARY = "Distributed renewable energy ontology for the Hikari actor covering solar PV, geothermal micro, storage, grid-edge microgrid, and consumption audit across the L2 Sustenance Tier." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "ConsumptionAuditRecord": "entityId",
  "InstallAttestation": "entityId",
  "ParcelEnergyAttestation": "entityId",
  "SilenEnergyReview": "entityId",
  "MicrogridNode": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-generation-output": {
    "objectType": "GenerationRecord",
    "primaryKey": "entityId"
  },
  "file-consumption-audit": {
    "objectType": "ConsumptionAuditRecord",
    "primaryKey": "entityId"
  },
  "attest-installation": {
    "objectType": "InstallAttestation",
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

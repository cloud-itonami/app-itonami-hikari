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
  description: "Common governed interface for cloud-itonami/app-itonami-hikari under ADR-2608130100 and ADR-0093.",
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

export const objGenerationRecord = defineObject({
  apiName: "GenerationRecord",
  displayName: "Generation Record",
  pluralDisplayName: "Generation Records",
  description: "Immutable record of energy produced by a Hikari generation cell, tracking kilowatt-hours, source type, and timestamp.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceType: str(),
    kilowattHours: dbl(),
    generationTimestamp: ts(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsumptionAuditRecord = defineObject({
  apiName: "ConsumptionAuditRecord",
  displayName: "Consumption Audit Record",
  pluralDisplayName: "Consumption Audit Records",
  description: "Audit trail of energy consumed by adherents and infrastructure, enforcing L2 Sustenance Tier minimums.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adherentId: str(),
    kilowattHoursConsumed: dbl(),
    auditTimestamp: ts(),
    sustenanceTierMet: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstallAttestation = defineObject({
  apiName: "InstallAttestation",
  displayName: "Installation Attestation",
  pluralDisplayName: "Installation Attestations",
  description: "Attestation record verifying that a generation cell was installed according to constitutional invariants (G4, G5, G8).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellId: str(),
    installerId: str(),
    attestationTimestamp: ts(),
    noNuclearVerified: bool(),
    noFossilVerified: bool(),
    noRareEarthVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParcelEnergyAttestation = defineObject({
  apiName: "ParcelEnergyAttestation",
  displayName: "Parcel Energy Attestation",
  pluralDisplayName: "Parcel Energy Attestations",
  description: "Attestation linking a geographic parcel to its energy generation capacity and constitutional compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    parcelId: str(),
    capacityKilowatts: dbl(),
    attestationTimestamp: ts(),
    geothermalWellCount: int(),
    windTurbineCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenEnergyReview = defineObject({
  apiName: "SilenEnergyReview",
  displayName: "Silicon Energy Review",
  pluralDisplayName: "Silicon Energy Reviews",
  description: "Review record for silicon Wave 2 fab partial load allocation at R3 maturity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fabLoadKilowatts: dbl(),
    reviewTimestamp: ts(),
    maturityLevel: str(),
    reviewerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMicrogridNode = defineObject({
  apiName: "MicrogridNode",
  displayName: "Microgrid Node",
  pluralDisplayName: "Microgrid Nodes",
  description: "A node in the grid-edge microgrid topology, representing a storage battery, geothermal well, solar array, or wind turbine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeType: str(),
    capacityKilowatts: dbl(),
    operational: bool(),
    commissionedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducesGeneration = defineLink({
  apiName: "producesGeneration",
  one: {
    object: objMicrogridNode,
    metadata: {
      apiName: "producedRecords",
      displayName: "producedRecords",
      pluralDisplayName: "producedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenerationRecord,
    metadata: {
      apiName: "producingNode",
      displayName: "producingNode",
      pluralDisplayName: "producingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttestsInstallation = defineLink({
  apiName: "attestsInstallation",
  one: {
    object: objInstallAttestation,
    metadata: {
      apiName: "attestedNodes",
      displayName: "attestedNodes",
      pluralDisplayName: "attestedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMicrogridNode,
    metadata: {
      apiName: "attestingRecord",
      displayName: "attestingRecord",
      pluralDisplayName: "attestingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoversParcel = defineLink({
  apiName: "coversParcel",
  one: {
    object: objParcelEnergyAttestation,
    metadata: {
      apiName: "nodesOnParcel",
      displayName: "nodesOnParcel",
      pluralDisplayName: "nodesOnParcel",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMicrogridNode,
    metadata: {
      apiName: "parcelAttestation",
      displayName: "parcelAttestation",
      pluralDisplayName: "parcelAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditsConsumption = defineLink({
  apiName: "auditsConsumption",
  one: {
    object: objConsumptionAuditRecord,
    metadata: {
      apiName: "auditedNodes",
      displayName: "auditedNodes",
      pluralDisplayName: "auditedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMicrogridNode,
    metadata: {
      apiName: "auditingRecord",
      displayName: "auditingRecord",
      pluralDisplayName: "auditingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewsFabLoad = defineLink({
  apiName: "reviewsFabLoad",
  one: {
    object: objSilenEnergyReview,
    metadata: {
      apiName: "reviewedNodes",
      displayName: "reviewedNodes",
      pluralDisplayName: "reviewedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMicrogridNode,
    metadata: {
      apiName: "reviewingRecord",
      displayName: "reviewingRecord",
      pluralDisplayName: "reviewingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordGenerationOutput = defineCreateObjectAction({
  objectType: objGenerationRecord,
  apiName: "record-generation-output",
  displayName: "Record Generation Output",
  description: "Create a new generation record capturing energy output from a microgrid node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceType: reqStr(),
    kilowattHours: reqDbl(),
    generationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileConsumptionAudit = defineCreateObjectAction({
  objectType: objConsumptionAuditRecord,
  apiName: "file-consumption-audit",
  displayName: "File Consumption Audit",
  description: "Log an energy consumption audit for an adherent or facility, checking L2 Sustenance Tier compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adherentId: reqStr(),
    kilowattHoursConsumed: reqDbl(),
    auditTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttestInstallation = defineCreateObjectAction({
  objectType: objInstallAttestation,
  apiName: "attest-installation",
  displayName: "Attest Installation",
  description: "File an installation attestation verifying constitutional invariants G4, G5, and G8 compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellId: reqStr(),
    installerId: reqStr(),
    attestationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterParcelAttestation = defineCreateObjectAction({
  objectType: objParcelEnergyAttestation,
  apiName: "register-parcel-attestation",
  displayName: "Register Parcel Attestation",
  description: "Register a geographic parcel with its energy capacity and generation asset counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    parcelId: reqStr(),
    capacityKilowatts: reqDbl(),
    attestationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSilenReview = defineCreateObjectAction({
  objectType: objSilenEnergyReview,
  apiName: "conduct-silen-review",
  displayName: "Conduct Silicon Energy Review",
  description: "Record a silicon Wave 2 fab partial load review at the current maturity level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fabLoadKilowatts: reqDbl(),
    reviewTimestamp: reqTs(),
    maturityLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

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

export const objGenerationRecord = defineObject({
  apiName: "GenerationRecord",
  displayName: "Generation Record",
  pluralDisplayName: "Generation Records",
  description: "Immutable record of energy output from a renewable generation source, bound to a specific parcel and time window.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceType: str(),
    outputKwh: dbl(),
    capacityKw: dbl(),
    reportingWindowStart: ts(),
    reportingWindowEnd: ts(),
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

export const objMicrogridNode = defineObject({
  apiName: "MicrogridNode",
  displayName: "Microgrid Node",
  pluralDisplayName: "Microgrid Nodes",
  description: "A physical or logical node within the grid-edge microgrid topology, representing a connection point for generation, storage, or load.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    nodeType: str(),
    ratedCapacityKw: dbl(),
    commissionedAt: ts(),
    operational: bool(),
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

export const objConsumptionAuditRecord = defineObject({
  apiName: "ConsumptionAuditRecord",
  displayName: "Consumption Audit Record",
  pluralDisplayName: "Consumption Audit Records",
  description: "Audit trail of energy consumption against the L2 Sustenance Tier threshold (≥3 kWh/day per adherent).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adherentId: str(),
    dailyConsumptionKwh: dbl(),
    sustenanceThresholdKwh: dbl(),
    auditDate: ts(),
    compliant: bool(),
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

export const objInstallAttestation = defineObject({
  apiName: "InstallAttestation",
  displayName: "Installation Attestation",
  pluralDisplayName: "Installation Attestations",
  description: "Formal attestation that a renewable energy installation has been completed and verified against constitutional invariants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    installationType: str(),
    installedCapacityKw: dbl(),
    attestedAt: ts(),
    noNuclearVerified: bool(),
    noFossilVerified: bool(),
    noRareEarthVerified: bool(),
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

export const objParcelEnergyAttestation = defineObject({
  apiName: "ParcelEnergyAttestation",
  displayName: "Parcel Energy Attestation",
  pluralDisplayName: "Parcel Energy Attestations",
  description: "Attestation binding a specific land parcel to its energy generation and consumption profile.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    parcelId: str(),
    parcelAreaSqM: dbl(),
    netGenerationKwh: dbl(),
    netConsumptionKwh: dbl(),
    attestedAt: ts(),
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

export const objSilenEnergyReview = defineObject({
  apiName: "SilenEnergyReview",
  displayName: "Silicon Energy Review",
  pluralDisplayName: "Silicon Energy Reviews",
  description: "Review record for silicon Wave 2 fab partial load allocation under the Hikari energy distribution framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fabLoadAllocationKw: dbl(),
    reviewDate: ts(),
    reviewerId: str(),
    approved: bool(),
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
      apiName: "coveredRecords",
      displayName: "coveredRecords",
      pluralDisplayName: "coveredRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenerationRecord,
    metadata: {
      apiName: "coveringAttestation",
      displayName: "coveringAttestation",
      pluralDisplayName: "coveringAttestation",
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
      apiName: "auditedAttestations",
      displayName: "auditedAttestations",
      pluralDisplayName: "auditedAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParcelEnergyAttestation,
    metadata: {
      apiName: "auditingRecord",
      displayName: "auditingRecord",
      pluralDisplayName: "auditingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewsSiliconLoad = defineLink({
  apiName: "reviewsSiliconLoad",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "hikariEnergyTierBToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hikariEnergyTierBGovernedRecords",
      displayName: "hikariEnergyTierBGovernedRecords",
      pluralDisplayName: "hikariEnergyTierBGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenerationRecord,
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
  apiName: "hikariEnergyTierBToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hikariEnergyTierBDomainItems",
      displayName: "hikariEnergyTierBDomainItems",
      pluralDisplayName: "hikariEnergyTierBDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenerationRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordGenerationOutput = defineCreateObjectAction({
  objectType: objGenerationRecord,
  apiName: "record-generation-output",
  displayName: "Record Generation Output",
  description: "Create a new generation record capturing energy output from a renewable source within a defined reporting window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceType: reqStr(),
    outputKwh: reqDbl(),
    capacityKw: reqDbl(),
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
  description: "File a formal attestation that a renewable energy installation is complete and verified against constitutional invariants G4, G5, and G8.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    installationType: reqStr(),
    installedCapacityKw: reqDbl(),
    attestedAt: reqTs(),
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
  description: "Record a daily energy consumption audit for an adherent, checking compliance against the L2 Sustenance Tier threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adherentId: reqStr(),
    dailyConsumptionKwh: reqDbl(),
    sustenanceThresholdKwh: reqDbl(),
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
  description: "Register a land parcel's net energy generation and consumption profile under the Hikari attestation framework.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    parcelId: reqStr(),
    parcelAreaSqM: reqDbl(),
    netGenerationKwh: reqDbl(),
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
  description: "Initiate and record a review of silicon Wave 2 fab partial load allocation against available Hikari generation capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fabLoadAllocationKw: reqDbl(),
    reviewDate: reqTs(),
    reviewerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

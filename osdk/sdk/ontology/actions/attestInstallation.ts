import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attestInstallation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationTimestamp: {
      displayName: 'AttestationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    installerId: {
      displayName: 'InstallerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    noFossilVerified: {
      displayName: 'NoFossilVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    noNuclearVerified: {
      displayName: 'NoNuclearVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    noRareEarthVerified: {
      displayName: 'NoRareEarthVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * File an installation attestation verifying constitutional invariants G4, G5, and G8 compliance.
   */
  export interface Params {
    readonly attestationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installerId: ActionParam.PrimitiveType<'string'>;

    readonly noFossilVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly noNuclearVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly noRareEarthVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * File an installation attestation verifying constitutional invariants G4, G5, and G8 compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attestInstallation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attestInstallation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * File an installation attestation verifying constitutional invariants G4, G5, and G8 compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} attestationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} installerId
 * @param {ActionParam.PrimitiveType<"boolean">} [noFossilVerified]
 * @param {ActionParam.PrimitiveType<"boolean">} [noNuclearVerified]
 * @param {ActionParam.PrimitiveType<"boolean">} [noRareEarthVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attestInstallation extends ActionDefinition<attestInstallation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attestInstallation';
    description: 'File an installation attestation verifying constitutional invariants G4, G5, and G8 compliance.';
    displayName: 'Attest Installation';
    modifiedEntities: {
      InstallAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: attestInstallation.ParamsDefinition;
    rid: 'ri.action.attest-installation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attest-installation';

    signatures: attestInstallation.Signatures;
  };
  apiName: 'attestInstallation';
  type: 'action';
  unsanitizedApiName: 'attest-installation';
  osdkMetadata: typeof $osdkMetadata;
}

export const attestInstallation: attestInstallation = {
  apiName: 'attestInstallation',
  type: 'action',
  unsanitizedApiName: 'attest-installation',
  osdkMetadata: $osdkMetadata,
};

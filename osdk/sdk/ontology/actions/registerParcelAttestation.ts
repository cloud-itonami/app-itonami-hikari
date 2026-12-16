import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerParcelAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestedAt: {
      displayName: 'AttestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    netConsumptionKwh: {
      displayName: 'NetConsumptionKwh';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    netGenerationKwh: {
      displayName: 'NetGenerationKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    parcelAreaSqM: {
      displayName: 'ParcelAreaSqM';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    parcelId: {
      displayName: 'ParcelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Register a land parcel's net energy generation and consumption profile under the Hikari attestation framework.
   */
  export interface Params {
    readonly attestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly netConsumptionKwh?: ActionParam.PrimitiveType<'double'> | null;

    readonly netGenerationKwh: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly parcelAreaSqM: ActionParam.PrimitiveType<'double'>;

    readonly parcelId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a land parcel's net energy generation and consumption profile under the Hikari attestation framework.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerParcelAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerParcelAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a land parcel's net energy generation and consumption profile under the Hikari attestation framework.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestedAt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [netConsumptionKwh]
 * @param {ActionParam.PrimitiveType<"double">} netGenerationKwh
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} parcelAreaSqM
 * @param {ActionParam.PrimitiveType<"string">} parcelId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerParcelAttestation extends ActionDefinition<registerParcelAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerParcelAttestation';
    description: "Register a land parcel's net energy generation and consumption profile under the Hikari attestation framework.";
    displayName: 'Register Parcel Attestation';
    modifiedEntities: {
      ParcelEnergyAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: registerParcelAttestation.ParamsDefinition;
    rid: 'ri.action.register-parcel-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-parcel-attestation';

    signatures: registerParcelAttestation.Signatures;
  };
  apiName: 'registerParcelAttestation';
  type: 'action';
  unsanitizedApiName: 'register-parcel-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerParcelAttestation: registerParcelAttestation = {
  apiName: 'registerParcelAttestation',
  type: 'action',
  unsanitizedApiName: 'register-parcel-attestation',
  osdkMetadata: $osdkMetadata,
};

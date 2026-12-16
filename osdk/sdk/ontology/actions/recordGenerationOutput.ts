import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGenerationOutput {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capacityKw: {
      displayName: 'CapacityKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outputKwh: {
      displayName: 'OutputKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reportingWindowEnd: {
      displayName: 'ReportingWindowEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reportingWindowStart: {
      displayName: 'ReportingWindowStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceType: {
      displayName: 'SourceType';
      multiplicity: false;
      nullable: false;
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
   * Create a new generation record capturing energy output from a renewable source within a defined reporting window.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capacityKw: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly outputKwh: ActionParam.PrimitiveType<'double'>;

    readonly reportingWindowEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reportingWindowStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new generation record capturing energy output from a renewable source within a defined reporting window.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGenerationOutput.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGenerationOutput.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new generation record capturing energy output from a renewable source within a defined reporting window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} capacityKw
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} outputKwh
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportingWindowEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportingWindowStart]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGenerationOutput extends ActionDefinition<recordGenerationOutput.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGenerationOutput';
    description: 'Create a new generation record capturing energy output from a renewable source within a defined reporting window.';
    displayName: 'Record Generation Output';
    modifiedEntities: {
      GenerationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGenerationOutput.ParamsDefinition;
    rid: 'ri.action.record-generation-output';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-generation-output';

    signatures: recordGenerationOutput.Signatures;
  };
  apiName: 'recordGenerationOutput';
  type: 'action';
  unsanitizedApiName: 'record-generation-output';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGenerationOutput: recordGenerationOutput = {
  apiName: 'recordGenerationOutput',
  type: 'action',
  unsanitizedApiName: 'record-generation-output',
  osdkMetadata: $osdkMetadata,
};

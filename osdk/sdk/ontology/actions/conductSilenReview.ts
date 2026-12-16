import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductSilenReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approved: {
      displayName: 'Approved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    fabLoadAllocationKw: {
      displayName: 'FabLoadAllocationKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewDate: {
      displayName: 'ReviewDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reviewerId: {
      displayName: 'ReviewerId';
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
   * Initiate and record a review of silicon Wave 2 fab partial load allocation against available Hikari generation capacity.
   */
  export interface Params {
    readonly approved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fabLoadAllocationKw: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly reviewerId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate and record a review of silicon Wave 2 fab partial load allocation against available Hikari generation capacity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductSilenReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductSilenReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate and record a review of silicon Wave 2 fab partial load allocation against available Hikari generation capacity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [approved]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fabLoadAllocationKw
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewDate
 * @param {ActionParam.PrimitiveType<"string">} reviewerId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductSilenReview extends ActionDefinition<conductSilenReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductSilenReview';
    description: 'Initiate and record a review of silicon Wave 2 fab partial load allocation against available Hikari generation capacity.';
    displayName: 'Conduct Silicon Energy Review';
    modifiedEntities: {
      SilenEnergyReview: {
        created: true;
        modified: false;
      };
    };
    parameters: conductSilenReview.ParamsDefinition;
    rid: 'ri.action.conduct-silen-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-silen-review';

    signatures: conductSilenReview.Signatures;
  };
  apiName: 'conductSilenReview';
  type: 'action';
  unsanitizedApiName: 'conduct-silen-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductSilenReview: conductSilenReview = {
  apiName: 'conductSilenReview',
  type: 'action',
  unsanitizedApiName: 'conduct-silen-review',
  osdkMetadata: $osdkMetadata,
};

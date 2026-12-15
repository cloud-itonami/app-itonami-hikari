import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileConsumptionAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adherentId: {
      displayName: 'AdherentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditTimestamp: {
      displayName: 'AuditTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    kilowattHoursConsumed: {
      displayName: 'KilowattHoursConsumed';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sustenanceTierMet: {
      displayName: 'SustenanceTierMet';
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
   * Log an energy consumption audit for an adherent or facility, checking L2 Sustenance Tier compliance.
   */
  export interface Params {
    readonly adherentId: ActionParam.PrimitiveType<'string'>;

    readonly auditTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kilowattHoursConsumed: ActionParam.PrimitiveType<'double'>;

    readonly sustenanceTierMet?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log an energy consumption audit for an adherent or facility, checking L2 Sustenance Tier compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileConsumptionAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileConsumptionAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log an energy consumption audit for an adherent or facility, checking L2 Sustenance Tier compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adherentId
 * @param {ActionParam.PrimitiveType<"timestamp">} auditTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} kilowattHoursConsumed
 * @param {ActionParam.PrimitiveType<"boolean">} [sustenanceTierMet]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileConsumptionAudit extends ActionDefinition<fileConsumptionAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileConsumptionAudit';
    description: 'Log an energy consumption audit for an adherent or facility, checking L2 Sustenance Tier compliance.';
    displayName: 'File Consumption Audit';
    modifiedEntities: {
      ConsumptionAuditRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: fileConsumptionAudit.ParamsDefinition;
    rid: 'ri.action.file-consumption-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-consumption-audit';

    signatures: fileConsumptionAudit.Signatures;
  };
  apiName: 'fileConsumptionAudit';
  type: 'action';
  unsanitizedApiName: 'file-consumption-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileConsumptionAudit: fileConsumptionAudit = {
  apiName: 'fileConsumptionAudit',
  type: 'action',
  unsanitizedApiName: 'file-consumption-audit',
  osdkMetadata: $osdkMetadata,
};

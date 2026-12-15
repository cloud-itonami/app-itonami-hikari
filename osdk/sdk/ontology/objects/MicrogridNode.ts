import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GenerationRecord } from './GenerationRecord.js';
import type { InstallAttestation } from './InstallAttestation.js';
import type { ParcelEnergyAttestation } from './ParcelEnergyAttestation.js';
import type { ConsumptionAuditRecord } from './ConsumptionAuditRecord.js';
import type { SilenEnergyReview } from './SilenEnergyReview.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MicrogridNode {
  export type PropertyKeys =
    | 'capacityKilowatts'
    | 'commissionedTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'nodeType'
    | 'operational'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attestingRecord: $SingleLinkAccessor<InstallAttestation>;
    readonly auditingRecord: $SingleLinkAccessor<ConsumptionAuditRecord>;
    readonly parcelAttestation: $SingleLinkAccessor<ParcelEnergyAttestation>;
    readonly producedRecords: GenerationRecord.ObjectSet;
    readonly reviewingRecord: $SingleLinkAccessor<SilenEnergyReview>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapacityKilowatts'
     */
    readonly capacityKilowatts: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommissionedTimestamp'
     */
    readonly commissionedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeType'
     */
    readonly nodeType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Operational'
     */
    readonly operational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MicrogridNode, MicrogridNode.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MicrogridNode.Props = keyof MicrogridNode.Props,
  > = $Osdk.Instance<MicrogridNode, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MicrogridNode.Props = keyof MicrogridNode.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MicrogridNode extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MicrogridNode';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MicrogridNode.ObjectSet;
    props: MicrogridNode.Props;
    linksType: MicrogridNode.Links;
    strictProps: MicrogridNode.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MicrogridNode';
    description: 'A node in the grid-edge microgrid topology, representing a storage battery, geothermal well, solar array, or wind turbine.';
    displayName: 'Microgrid Node';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      attestingRecord: $ObjectMetadata.Link<InstallAttestation, false>;
      auditingRecord: $ObjectMetadata.Link<ConsumptionAuditRecord, false>;
      parcelAttestation: $ObjectMetadata.Link<ParcelEnergyAttestation, false>;
      producedRecords: $ObjectMetadata.Link<GenerationRecord, true>;
      reviewingRecord: $ObjectMetadata.Link<SilenEnergyReview, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapacityKilowatts'
       */
      capacityKilowatts: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommissionedTimestamp'
       */
      commissionedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeType'
       */
      nodeType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Operational'
       */
      operational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MicrogridNode';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MicrogridNode = {
  type: 'object',
  apiName: 'MicrogridNode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MicrogridNode',
  },
} satisfies MicrogridNode & { internalDoNotUseMetadata: { rid: string } } as MicrogridNode;

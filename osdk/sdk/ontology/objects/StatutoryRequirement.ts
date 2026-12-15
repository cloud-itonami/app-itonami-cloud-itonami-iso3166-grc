import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryApplication } from './MarketEntryApplication.js';
import type { ComplianceGovernorCheck } from './ComplianceGovernorCheck.js';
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

export namespace StatutoryRequirement {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isHardCheck'
    | 'iso3166Code'
    | 'requirementCode'
    | 'requirementText'
    | 'retrievedAt'
    | 'sourceUrl'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applications: $SingleLinkAccessor<MarketEntryApplication>;
    readonly governorChecks: $SingleLinkAccessor<ComplianceGovernorCheck>;
  }

  export interface Props {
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
     *   display name: 'IsHardCheck'
     */
    readonly isHardCheck: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Iso3166Code'
     */
    readonly iso3166Code: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequirementCode'
     */
    readonly requirementCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequirementText'
     */
    readonly requirementText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetrievedAt'
     */
    readonly retrievedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceUrl'
     */
    readonly sourceUrl: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<StatutoryRequirement, StatutoryRequirement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatutoryRequirement.Props = keyof StatutoryRequirement.Props,
  > = $Osdk.Instance<StatutoryRequirement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatutoryRequirement.Props = keyof StatutoryRequirement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatutoryRequirement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatutoryRequirement';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatutoryRequirement.ObjectSet;
    props: StatutoryRequirement.Props;
    linksType: StatutoryRequirement.Links;
    strictProps: StatutoryRequirement.StrictProps;
    requiredProps: 'entityId';
    apiName: 'StatutoryRequirement';
    description: 'A single legal or regulatory requirement from the Hellenic statute catalog that governs market-entry or procurement activities.';
    displayName: 'Statutory Requirement';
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
      applications: $ObjectMetadata.Link<MarketEntryApplication, false>;
      governorChecks: $ObjectMetadata.Link<ComplianceGovernorCheck, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsHardCheck'
       */
      isHardCheck: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Iso3166Code'
       */
      iso3166Code: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequirementCode'
       */
      requirementCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequirementText'
       */
      requirementText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetrievedAt'
       */
      retrievedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceUrl'
       */
      sourceUrl: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.StatutoryRequirement';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatutoryRequirement = {
  type: 'object',
  apiName: 'StatutoryRequirement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatutoryRequirement',
  },
} satisfies StatutoryRequirement & { internalDoNotUseMetadata: { rid: string } } as StatutoryRequirement;

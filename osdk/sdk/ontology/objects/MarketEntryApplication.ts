import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StatutoryRequirement } from './StatutoryRequirement.js';
import type { ComplianceGovernorCheck } from './ComplianceGovernorCheck.js';
import type { MarketEntryPhase } from './MarketEntryPhase.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace MarketEntryApplication {
  export type PropertyKeys =
    | 'applicantJurisdiction'
    | 'applicantName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasEuEstablishment'
    | 'requiresEuEstablishment'
    | 'submittedAt'
    | 'taxRegistrationStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: AuditLedgerEntry.ObjectSet;
    readonly governorChecks: ComplianceGovernorCheck.ObjectSet;
    readonly phases: MarketEntryPhase.ObjectSet;
    readonly statutoryRequirements: StatutoryRequirement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicantJurisdiction'
     */
    readonly applicantJurisdiction: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApplicantName'
     */
    readonly applicantName: $PropType['string'] | undefined;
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
     *   display name: 'HasEuEstablishment'
     */
    readonly hasEuEstablishment: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresEuEstablishment'
     */
    readonly requiresEuEstablishment: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxRegistrationStatus'
     */
    readonly taxRegistrationStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MarketEntryApplication, MarketEntryApplication.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryApplication.Props = keyof MarketEntryApplication.Props,
  > = $Osdk.Instance<MarketEntryApplication, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryApplication.Props = keyof MarketEntryApplication.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketEntryApplication extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketEntryApplication';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketEntryApplication.ObjectSet;
    props: MarketEntryApplication.Props;
    linksType: MarketEntryApplication.Links;
    strictProps: MarketEntryApplication.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MarketEntryApplication';
    description: 'An application record for a business entity seeking to enter the Hellenic public-sector market or procurement pipeline.';
    displayName: 'Market-Entry Application';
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
      auditEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      governorChecks: $ObjectMetadata.Link<ComplianceGovernorCheck, true>;
      phases: $ObjectMetadata.Link<MarketEntryPhase, true>;
      statutoryRequirements: $ObjectMetadata.Link<StatutoryRequirement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicantJurisdiction'
       */
      applicantJurisdiction: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApplicantName'
       */
      applicantName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HasEuEstablishment'
       */
      hasEuEstablishment: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresEuEstablishment'
       */
      requiresEuEstablishment: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxRegistrationStatus'
       */
      taxRegistrationStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MarketEntryApplication';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketEntryApplication = {
  type: 'object',
  apiName: 'MarketEntryApplication',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketEntryApplication',
  },
} satisfies MarketEntryApplication & { internalDoNotUseMetadata: { rid: string } } as MarketEntryApplication;

export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-zaf" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.zafmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Zaf" as const;
export const ONTOLOGY_DISPLAY_NAME = "South Africa Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governs the public-sector market-entry, procurement, and regional-culture compliance lifecycle for South Africa (ISO3166 ZAF), covering statutory registration, B-BBEE verification, and national cultur" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/zaf-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ZafMarketEntryEntity": "entityId",
  "ZafStatuteRecord": "statuteId",
  "ZafCultureCatalogEntry": "catalogEntryId",
  "ZafCompliancePhase": "phaseId",
  "ZafGovernorContract": "contractId",
  "ZafAuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-entity": {
    "objectType": "ZafMarketEntryEntity",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "ZafCompliancePhase",
    "primaryKey": "phaseId"
  },
  "verify-statute-provenance": {
    "objectType": "ZafStatuteRecord",
    "primaryKey": "statuteId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "ZafAuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "evaluate-governor-contract": {
    "objectType": "ZafGovernorContract",
    "primaryKey": "contractId"
  },
  "ingest-culture-catalog-entry": {
    "objectType": "ZafCultureCatalogEntry",
    "primaryKey": "catalogEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

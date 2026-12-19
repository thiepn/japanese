import type * as S from "../../../t/src/convergence/sharedContract";
import type * as L from "../contracts/unifiedContract";
import {
  buildCompleteMigrationExport,
  type KotobaMigrationBundle,
} from "./migrationExport";
import { coverage } from "./contentServiceAdapter";
import * as scheduler from "./schedulerAdapter";
export function wrapKotoba(
  originalBundle: KotobaMigrationBundle,
): S.MigrationPackageEnvelope {
  const m = originalBundle.manifest,
    e = originalBundle.interoperableEnvelopes;
  return {
    unifiedContractVersion: "2.0.0",
    premergeProfileVersion: "1.0.1",
    sourceApp: "kotoba",
    sourceSchemaVersion: m.sourceSchemaVersion,
    contentVersion: m.contentVersion,
    exportedAt: m.exportedAt,
    recordCounts: m.recordCounts,
    exclusions: m.explicitExclusions,
    reviewTargets: e.reviewTargets,
    evidenceEvents: e.recentEvidenceEvents,
    originalBundle,
  };
}
export const p05 = {
  scheduler,
  coverage,
  wrapKotoba,
  async exportMigration(
    repository: import("../storage/repository").KotobaLearnerRepository,
    localStorageSnapshot: Record<string, string> = {},
  ) {
    return wrapKotoba(
      await buildCompleteMigrationExport({
        repository,
        localStorageSnapshot,
        includeRecordingBlobs: true,
      }),
    );
  },
  navigation(port: S.NavigationPort): L.NavigationPort {
    return {
      async navigate(r) {
        const origin = r.origin?.routeId;
        const result = await port.dispatch(
          r.type === "open-dictionary-lookup"
            ? { ...r, type: "open-dictionary", origin }
            : r.type === "return-to-origin"
              ? { type: "return-origin", origin }
              : r.type === "open-practice"
                ? {
                    type: r.type,
                    sourceApp: r.sourceApp,
                    mode: r.activityId,
                    entityIds: r.focusEntity ? [r.focusEntity.id] : undefined,
                    origin,
                  }
                : r.type === "open-review"
                  ? {
                      type: r.type,
                      sourceApp: r.sourceApp,
                      targetIds: r.targetEnvelopes?.map(
                        (t) => t.sourceTargetId,
                      ),
                      origin,
                    }
                  : { ...r, origin },
        );
        return { ...result, handledBy: result.handled ? "host" : "fallback" };
      },
    };
  },
  localization(port: S.LocalizationPort): L.LocalizationPort {
    return {
      getUiLanguage: () => port.getProfile().uiLanguage,
      getPreferences: () => {
        const p = port.getProfile();
        return {
          ...p,
          answerLanguage:
            p.answerLanguage === "romaji" ? "ja" : p.answerLanguage,
          comparisonLanguage: p.comparisonLanguage ?? "none",
        };
      },
      subscribe: (cb) =>
        port.subscribe?.((p) => cb(p.uiLanguage)) ?? (() => {}),
    };
  },
};

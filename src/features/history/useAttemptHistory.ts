import { useState, useEffect } from "react";
import type { Attempt } from "../../types/domain";
import { packages, readPackageSession } from "../tryout/packages";
import { archiveTryOut, readHistory, withSyncTimeout } from "./history";
type HistoryState = { uid: string; entries: Attempt[]; unavailable: boolean };
export function useAttemptHistory(
  uid: string | undefined,
  needsHistory: boolean,
  code: string,
) {
  const [historyState, setHistoryState] = useState<HistoryState | null>(null);
  const [refreshCount, retryHistory] = useState(0);
  const currentHistory = historyState?.uid === uid ? historyState : null;
  useEffect(() => {
    if (!uid || !needsHistory) return;
    let active = true;
    setHistoryState(null);
    async function load(owner: string) {
      let syncError = false;
      try {
        await withSyncTimeout(
          Promise.all(
            packages
              .filter((item) => item.questions !== undefined)
              .map((item) =>
                archiveTryOut(owner, item, readPackageSession(item, owner)),
              ),
          ),
        );
      } catch {
        syncError = true;
      }
      try {
        const saved = await withSyncTimeout(readHistory(owner));
        if (active)
          setHistoryState({
            uid: owner,
            entries: saved,
            unavailable: syncError,
          });
      } catch {
        if (active)
          setHistoryState({ uid: owner, entries: [], unavailable: true });
      }
    }
    void load(uid);
    return () => {
      active = false;
    };
  }, [uid, code, needsHistory, refreshCount]);

  return {
    currentHistory,
    retry: () => retryHistory((n) => n + 1),
    clearHistory: () => setHistoryState(null),
  };
}

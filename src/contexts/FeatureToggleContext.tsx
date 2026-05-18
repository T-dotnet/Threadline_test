import React, { createContext, useContext, useMemo } from "react";
import { FeatureFlags, useConfigStore, useAppStore } from "../services/store";

export type { FeatureFlags };

interface FeatureToggleContextType {
  flags: FeatureFlags;
  setFlag: (key: keyof FeatureFlags, value: boolean) => void;
  setAllFlags: (value: boolean) => void;
  resetToDefaults: () => void;
  activeCount: number;
  activeAssessmentId: string | null;
  setActiveAssessmentId: (id: string | null) => void;
  activeClientId: string | null;
  setActiveClientId: (id: string | null) => void;
  useGroupedTabs: boolean;
  setUseGroupedTabs: (value: boolean) => void;
}

const FeatureToggleContext = createContext<FeatureToggleContextType | undefined>(undefined);

export function FeatureToggleProvider({ children }: { children: React.ReactNode }) {
  const { flags, setFlag, setAllFlags, resetToDefaults, activeCount } = useConfigStore();
  const { activeAssessmentId, setActiveAssessmentId, activeClientId, setActiveClientId, useGroupedTabs, setUseGroupedTabs } = useAppStore();

  const value = useMemo(() => ({
    flags,
    setFlag,
    setAllFlags,
    resetToDefaults,
    activeCount,
    activeAssessmentId,
    setActiveAssessmentId,
    activeClientId,
    setActiveClientId,
    useGroupedTabs,
    setUseGroupedTabs
  }), [
    flags, setFlag, setAllFlags, resetToDefaults, activeCount,
    activeAssessmentId, setActiveAssessmentId, activeClientId, setActiveClientId, useGroupedTabs, setUseGroupedTabs
  ]);

  return (
    <FeatureToggleContext.Provider value={value}>
      {children}
    </FeatureToggleContext.Provider>
  );
}

export function useFeatureFlags() {
  const context = useContext(FeatureToggleContext);
  if (!context) throw new Error("useFeatureFlags must be used within a FeatureToggleProvider");
  return context;
}

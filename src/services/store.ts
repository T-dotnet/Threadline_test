import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// --- Types from original localStore.ts ---

export interface ClientRecord {
  id: string;
  name: string;
  extId: string;
  clinicians: string[];
  ref: string;
  consent: boolean;
  hasConflicts: boolean;
  missingDocs: string[];
  clinicalNotes: {
    author: string;
    timestamp: string;
    text: string;
    tag?: string;
  }[];
  lastUpdated: string;
}

export interface AssessmentRecord {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  date?: string;
  description?: string;
  notes?: string;
  overallImpression?: string;
  score?: string;
  percentile?: string;
  descriptor?: string;
  lifecycleState: 'created' | 'in-progress' | 'deferred' | 'completed';
  deferralDetails?: {
    missingInfo: string;
    nextStep: string;
    deferDate: string;
  };
  reviewedSections: string[];
  reportApproved: boolean;
  reportApprovedAt?: string;
  completenessAcknowledged?: boolean;
}

export interface EvidenceDecisionStore {
  acceptedItems: { id: string, rationale: string, timestamp: string }[];
  rejectedItems: Record<string, { rationale: string, timestamp: string }>;
  deferredItems: { id: string, reason: 'conflict' | 'missing_document' | 'insufficient_data' | 'timing', timestamp: string }[];
  modifiedItems: { id: string, originalValue: any, newValue: any, timestamp: string }[];
  hasSkippedConflicts: boolean;
  conflictSkippedAt: string | null;
}

export interface SessionRecord {
  id: string;
  date: string;
  focus: string;
  notes: string;
  score?: string;
  relevanceCause?: string;
  addedAt?: string;
  addedBy?: string;
  evidenceLabels?: string[];
  evidence?: any[];
  hasConflict?: boolean;
  description?: string;
  timestamp?: string;
}

export interface DocumentRecord {
  id: string;
  name: string;
  type: string;
  status: string;
  uploadDate: string;
  creationDate: string;
  version: string;
  uploadedAt: string;
}

export interface CognitiveLoopRecord {
  currentStep: 1 | 2 | 3 | 4 | 5 | 6;
  stepHistory: { step: number, label: string, timestamp: string }[];
  hypothesisText: string | null;
  hypothesisSubmittedAt: string | null;
  impressionFormulated: boolean;
  impressionFormulatedAt: null | string;
  isDeferred: boolean;
  deferredAt: null | string;
  reportApproved: boolean;
  reportApprovedAt: null | string;
  acceptedMappings: { id: string, label: string, confidence: number }[];
  conflicts: { id: string, description: string }[];
  missingDocuments: { id: string, name: string, description?: string }[];
}

// --- Configuration Store (Feature Flags) ---

export type FeatureFlags = {
  FEATURE_CLIENT_STATUS_BADGES: boolean;
  FEATURE_CLINICAL_NOTES_STRIP: boolean;
  FEATURE_ASSESSMENT_GATE: boolean;
  FEATURE_PRIOR_ASSESSMENT_COMPARE: boolean;
  FEATURE_DOCUMENT_COMPLETENESS_GATE: boolean;
  FEATURE_EVIDENCE_SOURCE_LINKS: boolean;
  FEATURE_WORKSPACE_STATUS_BAR: boolean;
  FEATURE_EQUALISED_MAPPING_ACTIONS: boolean;
  FEATURE_CONFIDENCE_BADGE: boolean;
  FEATURE_CONFLICT_RESOLUTION_GATE: boolean;
  FEATURE_HYPOTHESIS_FRAMING_PROMPT: boolean;
  FEATURE_DEFER_AS_PRIMARY_ACTION: boolean;
  FEATURE_UNCERTAINTY_INDICATOR: boolean;
  FEATURE_SEQUENTIAL_REPORT_REVIEW: boolean;
  FEATURE_REPORT_COMPLETENESS_CHECK: boolean;
  FEATURE_WORKSPACE_ALERTS_CONTEXT: boolean;
  FEATURE_COGNITIVE_LOOP_TRACKER: boolean;
  FEATURE_ASSESSMENT_DETAILS: boolean;
  FEATURE_SESSION_DETAILS: boolean;
  FEATURE_SINGLE_HYPOTHESIS: boolean;
  FEATURE_COMPACT_HUD: boolean;
  FEATURE_HIDE_EVIDENCE_BY_TAG: boolean;
  FEATURE_EVIDENCE_CONFLICT_DETECTION: boolean;
  FEATURE_SUGGESTED_NEXT_STEPS: boolean;
  FEATURE_ASSESSMENT_SCORING_AUTO: boolean;
  FEATURE_DASHBOARD_ANALYTICS: boolean;
  FEATURE_UX_COGNITIVE_PAUSE_ON_DIAGNOSIS: boolean;
  FEATURE_UX_WORKFLOW_TRIGGERED_INTERVENTIONS: boolean;
  FEATURE_UX_CROSS_TAB_SIGNALLING: boolean;
  FEATURE_UX_COGNITIVE_FRICTION_ON_ACCEPT: boolean;
  FEATURE_UX_SALIENT_UNCERTAINTY_INDICATORS: boolean;
  FEATURE_UX_CONTEXTUAL_DEFER_MECHANISM: boolean;
  FEATURE_UX_EVIDENCE_TRACEABILITY_ENHANCEMENT: boolean;
  FEATURE_UX_LONGITUDINAL_EVIDENCE_SYNTHESIS: boolean;
  FEATURE_INTELLIGENCE_INSIGHTS: boolean;
  FEATURE_HIDE_DEFER_BUTTON: boolean;
  FEATURE_IMPLICIT_GROUP_ACCEPTANCE: boolean;
  FEATURE_SHOW_CLINICAL_NOTES_SIDEBAR: boolean;
  FEATURE_CHANGES_SINCE_LAST_SESSION: boolean;
  FEATURE_SEQUENTIAL_EVIDENCE_REVIEW: boolean;
};

const DEFAULT_FLAGS: FeatureFlags = {
  FEATURE_CLIENT_STATUS_BADGES: true,
  FEATURE_CLINICAL_NOTES_STRIP: true,
  FEATURE_ASSESSMENT_GATE: true,
  FEATURE_PRIOR_ASSESSMENT_COMPARE: true,
  FEATURE_DOCUMENT_COMPLETENESS_GATE: false,
  FEATURE_EVIDENCE_SOURCE_LINKS: true,
  FEATURE_WORKSPACE_STATUS_BAR: true,
  FEATURE_EQUALISED_MAPPING_ACTIONS: false,
  FEATURE_CONFIDENCE_BADGE: true,
  FEATURE_CONFLICT_RESOLUTION_GATE: true,
  FEATURE_HYPOTHESIS_FRAMING_PROMPT: false,
  FEATURE_DEFER_AS_PRIMARY_ACTION: true,
  FEATURE_UNCERTAINTY_INDICATOR: true,
  FEATURE_SEQUENTIAL_REPORT_REVIEW: true,
  FEATURE_REPORT_COMPLETENESS_CHECK: true,
  FEATURE_WORKSPACE_ALERTS_CONTEXT: true,
  FEATURE_COGNITIVE_LOOP_TRACKER: true,
  FEATURE_ASSESSMENT_DETAILS: true,
  FEATURE_SESSION_DETAILS: true,
  FEATURE_SINGLE_HYPOTHESIS: true,
  FEATURE_COMPACT_HUD: true,
  FEATURE_HIDE_EVIDENCE_BY_TAG: false,
  FEATURE_EVIDENCE_CONFLICT_DETECTION: true,
  FEATURE_SUGGESTED_NEXT_STEPS: true,
  FEATURE_ASSESSMENT_SCORING_AUTO: true,
  FEATURE_DASHBOARD_ANALYTICS: false,
  FEATURE_UX_COGNITIVE_PAUSE_ON_DIAGNOSIS: true,
  FEATURE_UX_WORKFLOW_TRIGGERED_INTERVENTIONS: true,
  FEATURE_UX_CROSS_TAB_SIGNALLING: false,
  FEATURE_UX_COGNITIVE_FRICTION_ON_ACCEPT: true,
  FEATURE_UX_SALIENT_UNCERTAINTY_INDICATORS: true,
  FEATURE_UX_CONTEXTUAL_DEFER_MECHANISM: true,
  FEATURE_UX_EVIDENCE_TRACEABILITY_ENHANCEMENT: true,
  FEATURE_UX_LONGITUDINAL_EVIDENCE_SYNTHESIS: true,
  FEATURE_INTELLIGENCE_INSIGHTS: true,
  FEATURE_HIDE_DEFER_BUTTON: false,
  FEATURE_IMPLICIT_GROUP_ACCEPTANCE: true,
  FEATURE_SHOW_CLINICAL_NOTES_SIDEBAR: true,
  FEATURE_CHANGES_SINCE_LAST_SESSION: false,
  FEATURE_SEQUENTIAL_EVIDENCE_REVIEW: true,
};

interface ConfigState {
  flags: FeatureFlags;
  setFlag: (key: keyof FeatureFlags, value: boolean) => void;
  setAllFlags: (value: boolean) => void;
  resetToDefaults: () => void;
  activeCount: number;
}

export const useConfigStore = create<ConfigState>()(
  persist(
    (set, get) => ({
      flags: DEFAULT_FLAGS,
      activeCount: Object.values(DEFAULT_FLAGS).filter(Boolean).length,
      setFlag: (key, value) => {
        const currentFlags = get().flags;
        const nextFlags = { ...currentFlags, [key]: value };

        // Enforce dependencies for FEATURE_SINGLE_HYPOTHESIS
        if (key === "FEATURE_SINGLE_HYPOTHESIS" && value === true) {
          nextFlags.FEATURE_HYPOTHESIS_FRAMING_PROMPT = false;
          nextFlags.FEATURE_UNCERTAINTY_INDICATOR = false;
          nextFlags.FEATURE_DOCUMENT_COMPLETENESS_GATE = false;
        }

        set({ 
          flags: nextFlags,
          activeCount: Object.values(nextFlags).filter(Boolean).length 
        });
      },
      setAllFlags: (value) => {
        const nextFlags = { ...get().flags };
        Object.keys(nextFlags).forEach((key) => {
          (nextFlags as any)[key] = value;
        });
        set({ 
          flags: nextFlags,
          activeCount: Object.values(nextFlags).filter(Boolean).length
        });
      },
      resetToDefaults: () => {
        set({ 
          flags: DEFAULT_FLAGS,
          activeCount: Object.values(DEFAULT_FLAGS).filter(Boolean).length
        });
      },
    }),
    {
      name: 'feature_flags',
    }
  )
);

// --- Application Store (Active Navigation & Workspace State) ---

interface AppState {
  activeAssessmentId: string | null;
  activeClientId: string | null;
  useGroupedTabs: boolean;
  setActiveAssessmentId: (id: string | null) => void;
  setActiveClientId: (id: string | null) => void;
  setUseGroupedTabs: (value: boolean) => void;
  resetToDefaults: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      activeAssessmentId: "1",
      activeClientId: "125566",
      useGroupedTabs: true,
      setActiveAssessmentId: (id) => set({ activeAssessmentId: id }),
      setActiveClientId: (id) => set({ activeClientId: id }),
      setUseGroupedTabs: (value) => set({ useGroupedTabs: value }),
      resetToDefaults: () => set({
        activeAssessmentId: "1",
        activeClientId: "125566",
        useGroupedTabs: true,
      }),
    }),
    {
      name: 'app_state',
    }
  )
);

// --- Clinical Data Store (Replacing localStore.ts) ---

interface ClinicalState {
  clients: ClientRecord[];
  assessments: Record<string, AssessmentRecord[]>; // clientId -> assessments
  evidenceDecisions: Record<string, EvidenceDecisionStore>; // clientId:assessmentId -> decisions
  sessions: Record<string, SessionRecord[]>; // clientId -> sessions
  documents: Record<string, DocumentRecord[]>; // clientId -> documents
  cognitiveLoops: Record<string, CognitiveLoopRecord>; // clientId:assessmentId -> loop
  
  // Actions
  setClients: (clients: ClientRecord[]) => void;
  updateAssessment: (clientId: string, assessmentId: string, patch: Partial<AssessmentRecord>) => void;
  setAssessments: (clientId: string, assessments: AssessmentRecord[]) => void;
  setEvidenceDecisions: (clientId: string, assessmentId: string, decisions: EvidenceDecisionStore) => void;
  addSession: (clientId: string, session: SessionRecord) => void;
  setSessions: (clientId: string, sessions: SessionRecord[]) => void;
  addDocument: (clientId: string, doc: DocumentRecord) => void;
  updateCognitiveLoop: (clientId: string, assessmentId: string, patch: Partial<CognitiveLoopRecord>) => void;
  resetStore: () => void;
  
  // Getters (convenience helpers to use in selectors)
  getAssessments: (clientId: string) => AssessmentRecord[];
  getEvidenceDecisions: (clientId: string, assessmentId: string) => EvidenceDecisionStore;
  getCognitiveLoop: (clientId: string, assessmentId: string) => CognitiveLoopRecord;
  getClients: () => ClientRecord[];
  getDocuments: (clientId: string) => DocumentRecord[];
}

export const useClinicalStore = create<ClinicalState>()(
  persist(
    (set, get) => ({
      clients: [],
      assessments: {},
      evidenceDecisions: {},
      sessions: {},
      documents: {},
      cognitiveLoops: {},

      setClients: (clients) => set({ clients }),
      
      setAssessments: (clientId, assessments) => set((state) => ({
        assessments: { ...state.assessments, [clientId]: assessments }
      })),

      updateAssessment: (clientId, assessmentId, patch) => set((state) => {
        const clientAssessments = state.assessments[clientId] || [];
        const updated = clientAssessments.map(a => a.id === assessmentId ? { ...a, ...patch } : a);
        return {
          assessments: { ...state.assessments, [clientId]: updated }
        };
      }),

      setEvidenceDecisions: (clientId, assessmentId, decisions) => set((state) => ({
        evidenceDecisions: { ...state.evidenceDecisions, [`${clientId}:${assessmentId}`]: decisions }
      })),

      addSession: (clientId, session) => set((state) => {
        const clientSessions = state.sessions[clientId] || [];
        return {
          sessions: { ...state.sessions, [clientId]: [...clientSessions, session] }
        };
      }),

      setSessions: (clientId, sessions) => set((state) => ({
        sessions: { ...state.sessions, [clientId]: sessions }
      })),

      addDocument: (clientId, doc) => set((state) => {
        const clientDocs = state.documents[clientId] || [];
        return {
          documents: { ...state.documents, [clientId]: [...clientDocs, doc] }
        };
      }),

      updateCognitiveLoop: (clientId, assessmentId, patch) => set((state) => {
        const key = `${clientId}:${assessmentId}`;
        const current = state.cognitiveLoops[key] || {
          currentStep: 1,
          stepHistory: [],
          hypothesisText: null,
          hypothesisSubmittedAt: null,
          impressionFormulated: false,
          impressionFormulatedAt: null,
          isDeferred: false,
          deferredAt: null,
          reportApproved: false,
          reportApprovedAt: null,
          acceptedMappings: [],
          conflicts: [],
          missingDocuments: []
        };
        return {
          cognitiveLoops: { ...state.cognitiveLoops, [key]: { ...current, ...patch } }
        };
      }),

      // Getters
      getAssessments: (clientId) => get().assessments[clientId] || [],
      
      getEvidenceDecisions: (clientId, assessmentId) => 
        get().evidenceDecisions[`${clientId}:${assessmentId}`] || {
          acceptedItems: [],
          rejectedItems: {},
          deferredItems: [],
          modifiedItems: [],
          hasSkippedConflicts: false,
          conflictSkippedAt: null
        },

      getCognitiveLoop: (clientId, assessmentId) => 
        get().cognitiveLoops[`${clientId}:${assessmentId}`] || {
          currentStep: 1,
          stepHistory: [],
          hypothesisText: null,
          hypothesisSubmittedAt: null,
          impressionFormulated: false,
          impressionFormulatedAt: null,
          isDeferred: false,
          deferredAt: null,
          reportApproved: false,
          reportApprovedAt: null,
          acceptedMappings: [],
          conflicts: [],
          missingDocuments: []
        },

      getClients: () => get().clients,
      getDocuments: (clientId) => get().documents[clientId] || [],
      resetStore: () => set((state) => {
        const preservedDecisions: Record<string, EvidenceDecisionStore> = {};
        Object.entries(state.evidenceDecisions).forEach(([key, decisions]) => {
          if (Object.keys(decisions.rejectedItems).length > 0) {
            preservedDecisions[key] = {
              acceptedItems: [],
              rejectedItems: decisions.rejectedItems,
              deferredItems: [],
              modifiedItems: [],
              hasSkippedConflicts: false,
              conflictSkippedAt: null
            };
          }
        });
        
        return {
          clients: [],
          assessments: {},
          evidenceDecisions: preservedDecisions,
          sessions: {},
          documents: {},
          cognitiveLoops: {},
        };
      }),
    }),
    {
      name: 'clinical_data',
    }
  )
);

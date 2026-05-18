import React, { useState } from "react";
import { Search, ShieldAlert, Sparkles, Layout, Brain, RotateCcw, CheckSquare, Square, ChevronDown, ChevronRight } from "lucide-react";
import { useFeatureFlags, FeatureFlags } from "../../contexts/FeatureToggleContext";
import { Modal, Button, Typography, Input } from "../../components/ui";
import { cn } from "../../lib/utils";

interface FeatureToggleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ToggleCategory = "Workflow Compliance" | "UI Enhancements" | "Analysis & Intelligence" | "System Logic" | "Cognitive Safety (HF-001)" | "Legacy" | "Unused";

interface ToggleItem {
  key: keyof FeatureFlags;
  label: string;
  description: string;
  category: ToggleCategory;
}

const CATEGORY_ICONS: Record<ToggleCategory, React.ReactNode> = {
  "Workflow Compliance": <ShieldAlert size={14} />,
  "UI Enhancements": <Layout size={14} />,
  "Analysis & Intelligence": <Sparkles size={14} />,
  "System Logic": <Brain size={14} />,
  "Cognitive Safety (HF-001)": <Brain size={14} className="text-orange-500" />,
  "Legacy": <RotateCcw size={14} className="text-slate-400" />,
  "Unused": <Square size={14} className="text-slate-400" />
};

export function FeatureToggleModal({ isOpen, onClose }: FeatureToggleModalProps) {
  const { flags, setFlag, setAllFlags, resetToDefaults, activeCount } = useFeatureFlags();
  const [search, setSearch] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>(() => ({
    "Workflow Compliance": true,
    "UI Enhancements": true,
    "Analysis & Intelligence": true,
    "System Logic": true,
    "Cognitive Safety (HF-001)": true,
    "Legacy": false,
    "Unused": false
  }));

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  if (!isOpen) return null;

  const toggleItems: ToggleItem[] = [
    {
      key: "FEATURE_SEQUENTIAL_EVIDENCE_REVIEW",
      label: "Sequential Evidence Review Flow",
      description: "Requires evidence sources to be reviewed to unlock Clinical Findings, and Findings to be reviewed to unlock Next Steps.",
      category: "Workflow Compliance"
    },
    {
      key: "FEATURE_SINGLE_HYPOTHESIS",
      label: "Single Hypothesis Input",
      description: "Restricts hypothesis input to a single field instead of multiple sections.",
      category: "UI Enhancements"
    },
    {
      key: "FEATURE_COMPACT_HUD",
      label: "Compact HUD Mode",
      description: "Reduces UI density for a more focused clinical view.",
      category: "Legacy"
    },
    {
      key: "FEATURE_HIDE_EVIDENCE_BY_TAG",
      label: "Source-Only Evidence View",
      description: "Hides the 'By Tag' grouping in the evidence workspace.",
      category: "UI Enhancements"
    },
    {
      key: "FEATURE_HIDE_DEFER_BUTTON",
      label: "Hide Defer Button",
      description: "Hides the 'Defer' action button in the evidence workspace review flow.",
      category: "Legacy"
    },
    {
      key: "FEATURE_IMPLICIT_GROUP_ACCEPTANCE",
      label: "Implicit Group Acceptance",
      description: "Automatically accepts a source or tag group when all of its individual evidence items are accepted in 'By Item' view.",
      category: "UI Enhancements"
    },
    {
      key: "FEATURE_CLIENT_STATUS_BADGES",
      label: "Client Status Badges",
      description: "Shows visual status indicators (Conflicts, In Progress, etc.) on the client list cards.",
      category: "Unused"
    },
    {
      key: "FEATURE_CLINICAL_NOTES_STRIP",
      label: "Clinical Notes Summary",
      description: "Displays a collapsible summary of recent clinical notes in Evidence and Analysis workspaces.",
      category: "Unused"
    },
    {
      key: "FEATURE_SHOW_CLINICAL_NOTES_SIDEBAR",
      label: "Show Clinical Note Sidebar Tool",
      description: "Enables the floating side tool for viewing and adding clinical notes across workspaces.",
      category: "Legacy"
    },
    {
      key: "FEATURE_CHANGES_SINCE_LAST_SESSION",
      label: "Changes Since Last Session Banner",
      description: "Displays a banner highlighting changes since the clinician last opened the assessment.",
      category: "UI Enhancements"
    },
    {
      key: "FEATURE_ASSESSMENT_DETAILS",
      label: "Assessment Detail View",
      description: "Shows expanded details and clinical notes for assessments.",
      category: "Legacy"
    },
    {
      key: "FEATURE_SESSION_DETAILS",
      label: "Session Detail View",
      description: "Shows expanded metadata and notes for clinical sessions.",
      category: "Unused"
    },
    {
      key: "FEATURE_DEFER_AS_PRIMARY_ACTION",
      label: "Primary Defer Action",
      description: "Elevates 'Defer' to a primary action in the evidence review UI.",
      category: "Unused"
    },
    {
      key: "FEATURE_WORKSPACE_STATUS_BAR",
      label: "Workspace Status Bar",
      description: "Shows a global status bar with case alerts and progress.",
      category: "Legacy"
    },
    {
      key: "FEATURE_COGNITIVE_LOOP_TRACKER",
      label: "Cognitive Loop Tracker",
      description: "Tracks and visualizes clinical reasoning cycles.",
      category: "Legacy"
    },
    {
      key: "FEATURE_EVIDENCE_SOURCE_LINKS",
      label: "Evidence Source Links",
      description: "Enables direct links to source documents from evidence snippets.",
      category: "Unused"
    },
    {
      key: "FEATURE_ASSESSMENT_GATE",
      label: "Assessment Activation Guard",
      description: "Requires an active assessment to be selected before accessing Analysis, Evidence, or Report workspaces.",
      category: "Workflow Compliance"
    },
    {
      key: "FEATURE_PRIOR_ASSESSMENT_COMPARE",
      label: "Assessment Compare Sidebar",
      description: "Shows a collapsible sidebar with prior assessment summaries when a new assessment is active.",
      category: "UI Enhancements"
    },
    {
      key: "FEATURE_CONFLICT_RESOLUTION_GATE",
      label: "Conflict Resolution Gate",
      description: "Blocks progress if unhandled evidence conflicts exist.",
      category: "Workflow Compliance"
    },
    {
      key: "FEATURE_EQUALISED_MAPPING_ACTIONS",
      label: "Equalised Mapping Actions",
      description: "Ensures consistent weight for Accept/Reject actions in evidence mapping.",
      category: "Unused"
    },
    {
      key: "FEATURE_DOCUMENT_COMPLETENESS_GATE",
      label: "Document Completeness Gate",
      description: "Requires all required documents to be mapped to an assessment before moving to Analysis.",
      category: "Legacy"
    },
    {
      key: "FEATURE_WORKSPACE_ALERTS_CONTEXT",
      label: "Workspace Alerts Engine",
      description: "Enables the global alerts and conflict monitoring system.",
      category: "System Logic"
    },
    {
      key: "FEATURE_SHOW_CLINICAL_NOTES_SIDEBAR",
      label: "Clinical Notes Sidebar",
      description: "Shows a collapsible sidebar for clinical notes in the Evidence Workspace.",
      category: "UI Enhancements"
    },
    {
      key: "FEATURE_EVIDENCE_CONFLICT_DETECTION",
      label: "Evidence Conflict Detection",
      description: "Highlights conflicting responses within the Transcript view in the Evidence workspace.",
      category: "Unused"
    },
    {
      key: "FEATURE_HYPOTHESIS_FRAMING_PROMPT",
      label: "Hypothesis Framing Prompt",
      description: "Provides AI-driven prompts for diagnostic hypothesis framing.",
      category: "Legacy"
    },
    {
      key: "FEATURE_INTELLIGENCE_INSIGHTS",
      label: "Intelligence Insights",
      description: "Shows contextual analysis and trend data (Intelligence Insights card) in Evidence workspace.",
      category: "Analysis & Intelligence"
    },
    {
      key: "FEATURE_UNCERTAINTY_INDICATOR",
      label: "Uncertainty Indicator",
      description: "Shows visual indicators for areas of high clinical uncertainty.",
      category: "Legacy"
    },
    {
      key: "FEATURE_CONFIDENCE_BADGE",
      label: "Confidence Badging",
      description: "Shows High/Med/Low confidence badges next to dynamically extracted criteria.",
      category: "Legacy"
    },
    {
      key: "FEATURE_SEQUENTIAL_REPORT_REVIEW",
      label: "Sequential Report Review",
      description: "Forces clinicians to mark each section of a report as 'Reviewed' before allowing download.",
      category: "Workflow Compliance"
    },
    {
      key: "FEATURE_REPORT_COMPLETENESS_CHECK",
      label: "Report Completeness Warning",
      description: "Shows a warning modal if any accepted Evidence mappings are missing from the final Report.",
      category: "Workflow Compliance"
    },
    {
      key: "FEATURE_SUGGESTED_NEXT_STEPS",
      label: "Suggested Next Steps",
      description: "Auto-generates clinical next steps based on the current body of accepted evidence.",
      category: "Unused"
    },
    {
      key: "FEATURE_ASSESSMENT_SCORING_AUTO",
      label: "Auto Assessment Scoring",
      description: "Automatically computes scores for questionnaires like PHQ-9 instead of just extracting values.",
      category: "Unused"
    },
    {
      key: "FEATURE_DASHBOARD_ANALYTICS",
      label: "Dashboard Analytics",
      description: "Shows global stats (cases in progress, queue size) on the main Patient List screen.",
      category: "Unused"
    },
    {
      key: "FEATURE_UX_COGNITIVE_PAUSE_ON_DIAGNOSIS",
      label: "Cognitive Pause on Conclusion",
      description: "Forces a 3-second 'analytical pause' with a summary of contradictory evidence before a diagnosis can be finalized.",
      category: "Cognitive Safety (HF-001)"
    },
    {
      key: "FEATURE_UX_WORKFLOW_TRIGGERED_INTERVENTIONS",
      label: "Workflow-Triggered Evidence Scrutiny",
      description: "Automatically surface contradictory evidence clips directly within the analysis flow based on current clinician findings.",
      category: "Cognitive Safety (HF-001)"
    },
    {
      key: "FEATURE_UX_CROSS_TAB_SIGNALLING",
      label: "Dynamic Cross-Workspace Signaling",
      description: "Show real-time updates and indicators in Workspace tabs if new evidence contradicts current analysis logic.",
      category: "Legacy"
    },
    {
      key: "FEATURE_UX_COGNITIVE_FRICTION_ON_ACCEPT",
      label: "Intentional Acceptance Friction",
      description: "Requires a 1-click confirmation or brief selection of 'Why' when accepting an AI-suggested finding to combat automation bias.",
      category: "Cognitive Safety (HF-001)"
    },
    {
      key: "FEATURE_UX_SALIENT_UNCERTAINTY_INDICATORS",
      label: "Salient Uncertainty Visualization",
      description: "Uses high-contrast color coding and 'shimmer' effects on low-confidence AI extracts to signal ambiguity.",
      category: "Unused"
    },
    {
      key: "FEATURE_UX_CONTEXTUAL_DEFER_MECHANISM",
      label: "Inline Defer & Re-evaluate",
      description: "Places 'Defer' and 'Need more evidence' actions at primary focal points within the diagnostic decision units.",
      category: "Unused"
    },
    {
      key: "FEATURE_UX_EVIDENCE_TRACEABILITY_ENHANCEMENT",
      label: "Direct Evidence-to-logic Traceability",
      description: "Hovering over a finding instantly previews the raw source paragraph to ensure traceability and reduce 'black box' trust.",
      category: "Cognitive Safety (HF-001)"
    },
    {
      key: "FEATURE_UX_LONGITUDINAL_EVIDENCE_SYNTHESIS",
      label: "Longitudinal Evidence Baseline",
      description: "Visualizes the progression of a specific symptom across multiple historical sessions to prevent anchoring on recent data.",
      category: "Cognitive Safety (HF-001)"
    }
  ];

  const grouped = toggleItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<ToggleCategory, ToggleItem[]>);

  const categoriesOrder: ToggleCategory[] = [
    "Workflow Compliance",
    "UI Enhancements",
    "Analysis & Intelligence",
    "System Logic",
    "Cognitive Safety (HF-001)",
    "Legacy",
    "Unused"
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-3">
          <div className="bg-primary text-white p-2 rounded-lg shrink-0">
            <Brain size={20} />
          </div>
          <div>
            <Typography variant="h3" className="m-0">Development Feature Toggles</Typography>
            <div className="text-[13px] text-text-secondary flex items-center gap-1.5 mt-0.5">
              <span>{activeCount} features active</span>
              <div className="w-1 h-1 rounded-full bg-slate-300" />
              <span>Audit Sandbox Mode</span>
            </div>
          </div>
        </div>
      }
      width={700}
      footer={
        <div className="w-full flex items-center justify-between">
          <div className="text-[12px] text-text-secondary">
            Restart session if major workflow guardrails change.
          </div>
          <Button variant="primary" onClick={onClose}>
            Done
          </Button>
        </div>
      }
    >
      {/* Settings Bar */}
      <div className="flex items-center gap-4 bg-slate-50 p-4 border border-divider rounded-xl mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <Input 
            placeholder="Search features..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => setAllFlags(true)} className="text-primary hover:text-primary">
            <CheckSquare size={14} className="mr-1.5" /> All On
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setAllFlags(false)} className="text-text-secondary hover:text-text-primary">
            <Square size={14} className="mr-1.5" /> All Off
          </Button>
          <Button variant="outline" size="sm" onClick={resetToDefaults}>
            <RotateCcw size={14} className="mr-1.5" /> Reset
          </Button>
        </div>
      </div>

      {categoriesOrder.map(category => {
        const categoryItems = grouped[category];
        if (!categoryItems) return null;

        const items = categoryItems.filter(i => 
          i.label.toLowerCase().includes(search.toLowerCase()) || 
          i.description.toLowerCase().includes(search.toLowerCase())
        );

        if (items.length === 0) return null;

        const isExpanded = expandedCategories[category];

        return (
          <div key={category} className="mb-4 last:mb-0">
            <button 
              onClick={() => toggleCategory(category)}
              className="w-full flex items-center justify-between p-2 -mx-2 hover:bg-slate-50 rounded-lg transition-colors group mb-2"
            >
              <div className="flex items-center gap-2 text-[12px] font-bold text-slate-600 uppercase tracking-wider">
                <span className="text-primary">{CATEGORY_ICONS[category]}</span>
                {category}
              </div>
              <div className="text-slate-400 group-hover:text-slate-600">
                {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </div>
            </button>

            {isExpanded && (
              <div className="grid gap-3">
                {items.map(item => (
                  <div key={item.key} className={cn(
                    "flex items-start gap-4 p-4 rounded-xl border transition-all duration-200",
                    flags[item.key] ? "bg-white border-primary/20 shadow-sm" : "bg-slate-50 border-transparent shadow-none"
                  )}>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <div className={cn(
                          "text-[14px] font-semibold",
                          flags[item.key] ? "text-primary" : "text-text-primary"
                        )}>
                          {item.label}
                        </div>
                        {flags[item.key] && (
                          <div className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-light px-1.5 py-[2px] rounded">
                            Active
                          </div>
                        )}
                      </div>
                      <div className="text-[13px] text-text-secondary leading-relaxed">
                        {item.description}
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                      <input 
                        type="checkbox"
                        className="sr-only peer"
                        checked={flags[item.key]}
                        onChange={(e) => setFlag(item.key, e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </Modal>
  );
}

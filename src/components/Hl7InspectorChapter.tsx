import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  Clock,
  Copy,
  EyeOff,
  FileJson,
  GitBranch,
  Lock,
  Repeat,
  Search,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import {
  HL7_SAMPLES,
  buildFhirR4Preview,
  buildHl7Ack,
  maskPhiInHl7,
  parseHl7Message,
  type ParsedComponent,
} from '../utils/hl7Parser';

interface Hl7InspectorChapterProps {
  isStandalonePage?: boolean;
  onTriggerSfx: (text: string, e?: React.MouseEvent) => void;
}

type InspectorTab = 'tree' | 'fhir' | 'tools';

function formatHl7Timestamp(utc: boolean): string {
  const d = new Date();
  const y = utc ? d.getUTCFullYear() : d.getFullYear();
  const m = (utc ? d.getUTCMonth() : d.getMonth()) + 1;
  const day = utc ? d.getUTCDate() : d.getDate();
  const h = utc ? d.getUTCHours() : d.getHours();
  const min = utc ? d.getUTCMinutes() : d.getMinutes();
  const s = utc ? d.getUTCSeconds() : d.getSeconds();
  return `${y}${String(m).padStart(2, '0')}${String(day).padStart(2, '0')}${String(h).padStart(2, '0')}${String(min).padStart(2, '0')}${String(s).padStart(2, '0')}`;
}

function makeUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export const Hl7InspectorChapter: React.FC<Hl7InspectorChapterProps> = ({
  isStandalonePage = true,
  onTriggerSfx,
}) => {
  // Strictly in-memory React state — zero storage, zero network calls
  const [rawText, setRawText] = useState<string>(HL7_SAMPLES[0].message);
  const [activeTab, setActiveTab] = useState<InspectorTab>('tree');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showPrivacyBanner, setShowPrivacyBanner] = useState<boolean>(true);
  // Every segment/field/repetition/component starts COLLAPSED by default!
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(() => new Set());
  const [generatedUuid, setGeneratedUuid] = useState<string>(() => makeUuid());
  const [tsTick, setTsTick] = useState<number>(0);

  const HeadingTag = isStandalonePage ? 'h1' : 'h2';

  const parsed = useMemo(() => parseHl7Message(rawText), [rawText]);
  const fhirJson = useMemo(
    () => JSON.stringify(buildFhirR4Preview(parsed), null, 2),
    [parsed]
  );
  const ackText = useMemo(() => buildHl7Ack(parsed), [parsed]);

  const repetitionCount = useMemo(
    () =>
      parsed.segments.reduce(
        (acc, seg) => acc + seg.fields.filter((f) => f.hasRepetitions).length,
        0
      ),
    [parsed.segments]
  );

  const isSearching = searchQuery.trim().length > 0;

  const filteredSegments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return parsed.segments;
    return parsed.segments
      .map((seg) => {
        const segMatches =
          seg.name.toLowerCase().includes(q) ||
          seg.description.toLowerCase().includes(q);
        const matchingFields = segMatches
          ? seg.fields
          : seg.fields.filter(
              (f) =>
                f.path.toLowerCase().includes(q) ||
                f.label.toLowerCase().includes(q) ||
                f.rawValue.toLowerCase().includes(q)
            );
        return { ...seg, fields: matchingFields };
      })
      .filter((seg) => seg.fields.length > 0);
  }, [parsed.segments, searchQuery]);

  const toggleNode = (nodeId: string) => {
    setExpandedNodes((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  };

  const isExpanded = (nodeId: string) => isSearching || expandedNodes.has(nodeId);

  const expandAll = (e: React.MouseEvent) => {
    const all = new Set<string>();
    parsed.segments.forEach((seg) => {
      const segKey = `seg-${seg.lineNumber}`;
      all.add(segKey);
      seg.fields.forEach((f) => {
        const fKey = `${segKey}-${f.path}`;
        all.add(fKey);
        f.repetitions.forEach((rep) => {
          const rKey = `${fKey}-rep-${rep.index}`;
          all.add(rKey);
          rep.components.forEach((c) => {
            if (c.hasSubComponents) {
              all.add(`${rKey}-c-${c.index}`);
            }
          });
        });
      });
    });
    setExpandedNodes(all);
    onTriggerSfx('TREE EXPANDED!', e);
  };

  const collapseAll = (e: React.MouseEvent) => {
    setExpandedNodes(new Set());
    onTriggerSfx('COLLAPSED!', e);
  };

  const copyValue = (id: string, val: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedId(id);
    onTriggerSfx('COPIED!', e);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1400);
  };

  const renderComponentsBranch = (
    components: ParsedComponent[],
    parentKey: string,
    pathPrefix: string
  ) => {
    const nonEmpty = components.filter((c) => c.value !== '');
    return (
      <div className="tree-children comp-branch">
        {nonEmpty.map((comp) => {
          const compKey = `${parentKey}-c-${comp.index}`;
          const compPath = `${pathPrefix}.${comp.index}`;
          const compOpen = isExpanded(compKey);

          if (comp.hasSubComponents) {
            return (
              <div key={compKey} className="tree-branch-item">
                <div
                  className="tree-node-bar comp-node expandable"
                  onClick={() => toggleNode(compKey)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={compOpen}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleNode(compKey);
                    }
                  }}
                >
                  <span className={`tree-chevron ${compOpen ? 'open' : ''}`}>
                    <ChevronRight size={15} />
                  </span>
                  <span className="tree-path-pill comp">{compPath}</span>
                  <span className="tree-sep-tag sub">
                    SUB-COMP (<code>{parsed.subCompSep}</code>) • {comp.subComponents.length}
                  </span>
                  <span className="tree-preview-val">{comp.value}</span>
                  <button
                    type="button"
                    className="raw-mini-copy"
                    onClick={(e) => copyValue(compKey, comp.value, e)}
                    title={`Copy raw component ${compPath}`}
                  >
                    {copiedId === compKey ? <Check size={12} /> : <Copy size={12} />}
                    {copiedId === compKey ? 'COPIED' : 'COPY'}
                  </button>
                </div>

                {compOpen && (
                  <div className="tree-children subcomp-branch">
                    {comp.subComponents.map((sub) => {
                      const subKey = `${compKey}-s-${sub.index}`;
                      const subPath = `${compPath}.${sub.index}`;
                      return (
                        <div key={subKey} className="tree-branch-item">
                          <div className="tree-leaf-row sub-leaf">
                            <span className="tree-path-pill sub">{subPath}</span>
                            <button
                              type="button"
                              className="extracted-val-single"
                              onClick={(e) => copyValue(subKey, sub.value, e)}
                              title={`Click to copy sub-component ${subPath}`}
                            >
                              {sub.value || '""'}
                            </button>
                            <button
                              type="button"
                              className="raw-mini-copy"
                              onClick={(e) => copyValue(subKey, sub.value, e)}
                            >
                              {copiedId === subKey ? <Check size={12} /> : <Copy size={12} />}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          return (
            <div key={compKey} className="tree-branch-item">
              <div className="tree-leaf-row comp-leaf">
                <span className="tree-path-pill comp">{compPath}</span>
                <button
                  type="button"
                  className="extracted-val-single"
                  onClick={(e) => copyValue(compKey, comp.value, e)}
                  title={`Click to copy component ${compPath}`}
                >
                  {comp.value}
                </button>
                <button
                  type="button"
                  className="raw-mini-copy"
                  onClick={(e) => copyValue(compKey, comp.value, e)}
                >
                  {copiedId === compKey ? <Check size={12} /> : <Copy size={12} />}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const localTs = formatHl7Timestamp(false);
  const utcTs = formatHl7Timestamp(true);
  void tsTick;

  return (
    <section aria-label="HL7 Inspector — Browser-Local HL7v2 Tree Explorer and FHIR R4 Previewer">
      <div className="chapter-header">
        <div>
          <span className="narrator-box">
            INTERACTIVE HL7® TREE • 100% BROWSER-LOCAL • ZERO STORAGE
          </span>
          <HeadingTag className="chapter-title">
            VIBIN&apos;S HL7® INSPECTOR
          </HeadingTag>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {!showPrivacyBanner && (
            <button
              type="button"
              className="belt-chip-btn"
              onClick={() => setShowPrivacyBanner(true)}
            >
              <Lock size={13} />
              PRIVACY INFO
            </button>
          )}
          <span className="sfx-burst" style={{ background: '#00e5ff', color: '#0e0e14', textShadow: 'none' }}>
            HL7® TREE!
          </span>
        </div>
      </div>

      {/* Dismissible Privacy Banner */}
      {showPrivacyBanner && (
        <div className="comic-panel inspector-privacy-banner" role="note">
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <Lock size={19} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>100% BROWSER-MEMORY ONLY • ZERO STORAGE • ZERO NETWORK CALLS:</strong>{' '}
              Everything runs locally inside your browser tab. Nothing is logged, saved, or
              sent to any server.{' '}
              <span style={{ textDecoration: 'underline' }}>
                Please avoid pasting real patient PHI
              </span>{' '}
              — use synthetic test messages or click <strong>MASK PHI</strong> immediately to
              de-identify in memory.
            </div>
          </div>
          <button
            type="button"
            className="inspector-banner-close"
            onClick={() => setShowPrivacyBanner(false)}
            aria-label="Close privacy banner"
            title="Dismiss privacy banner"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Main Inspector Workspace */}
      <div className="comic-panel inspector-shell">
        {/* Sample Presets + Privacy Actions */}
        <div className="belt-toolbar">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span className="font-mono" style={{ fontSize: '0.76rem', fontWeight: 800 }}>
              SYNTHETIC SAMPLES:
            </span>
            {HL7_SAMPLES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                className="belt-chip-btn"
                onClick={(e) => {
                  setRawText(sample.message);
                  setExpandedNodes(new Set());
                  onTriggerSfx(sample.id.toUpperCase() + '!', e);
                }}
              >
                {sample.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              type="button"
              className="belt-action-btn mask"
              onClick={(e) => {
                setRawText((prev) => maskPhiInHl7(prev));
                onTriggerSfx('PHI MASKED!', e);
              }}
              title="Replace PID/NK1/IN1 sensitive fields with synthetic values in memory"
            >
              <EyeOff size={15} />
              MASK PHI
            </button>

            <button
              type="button"
              className="belt-action-btn nuke"
              onClick={(e) => {
                setRawText('');
                setSearchQuery('');
                setExpandedNodes(new Set());
                onTriggerSfx('WIPED!', e);
              }}
              title="Wipe all pasted text from browser memory immediately"
            >
              <Trash2 size={15} />
              NUKE / CLEAR
            </button>
          </div>
        </div>

        {/* Raw HL7v2 Input */}
        <textarea
          className="belt-textarea"
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          placeholder="Paste a synthetic HL7v2 message here (e.g. MSH|^~\&|...) — parsed 100% locally in browser memory..."
          spellCheck={false}
          rows={6}
          aria-label="Raw HL7v2 message input"
        />

        {/* Telemetry & Encoding Bar */}
        <div className="belt-meta-strip">
          <span>
            <strong>MSG TYPE:</strong> {parsed.messageType}
          </span>
          <span>
            <strong>VERSION:</strong> {parsed.version || '—'}
          </span>
          <span>
            <strong>CONTROL ID:</strong> {parsed.controlId || '—'}
          </span>
          <span>
            <strong>SEGMENTS:</strong> {parsed.segments.length}
          </span>
          <span>
            <strong>FIELD:</strong> <code>{parsed.fieldSep}</code>
          </span>
          <span>
            <strong>COMP:</strong> <code>{parsed.compSep}</code>
          </span>
          <span>
            <strong>SUB-COMP:</strong> <code>{parsed.subCompSep}</code>
          </span>
          <span
            style={{
              background: repetitionCount > 0 ? '#0e0e14' : 'transparent',
              color: repetitionCount > 0 ? '#00e5ff' : 'inherit',
              padding: repetitionCount > 0 ? '2px 8px' : 0,
            }}
          >
            <strong>REP:</strong> <code>{parsed.repSep}</code> ({repetitionCount} repeating)
          </span>
        </div>

        {/* Output Mode Tabs */}
        <div className="belt-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'tree'}
            className={`belt-tab ${activeTab === 'tree' ? 'active' : ''}`}
            onClick={() => setActiveTab('tree')}
          >
            <GitBranch size={15} />
            HL7® TREE ({parsed.segments.length} SEGMENTS)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'fhir'}
            className={`belt-tab ${activeTab === 'fhir' ? 'active' : ''}`}
            onClick={() => setActiveTab('fhir')}
          >
            <FileJson size={15} />
            FHIR® R4 PREVIEW
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'tools'}
            className={`belt-tab ${activeTab === 'tools' ? 'active' : ''}`}
            onClick={() => setActiveTab('tools')}
          >
            <Clock size={15} />
            ACK &amp; DEV TOOLS
          </button>
        </div>

        {/* TAB 1: ANIMATED 5-LEVEL COLLAPSIBLE HL7 TREE */}
        {activeTab === 'tree' && (
          <div>
            {/* Tree Controls: Search + Expand All / Collapse All */}
            <div className="tree-controls-row">
              <div className="belt-search-wrap" style={{ flex: 1, marginBottom: 0 }}>
                <Search size={17} />
                <input
                  type="text"
                  className="belt-search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tree (e.g. PID-3, Stark, 2.16.840, Glucose) — auto-expands matches..."
                  aria-label="Filter decoded HL7 tree"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    style={{
                      border: 'none',
                      background: 'none',
                      cursor: 'pointer',
                      fontWeight: 800,
                    }}
                  >
                    ✕
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="belt-chip-btn" onClick={expandAll}>
                  <ChevronsUpDown size={14} />
                  EXPAND ALL
                </button>
                <button type="button" className="belt-chip-btn" onClick={collapseAll}>
                  <ChevronsDownUp size={14} />
                  COLLAPSE ALL
                </button>
              </div>
            </div>

            {/* Hierarchy Legend */}
            <div className="tree-legend">
              <span>CLICK ANY BRANCH TO DRILL DOWN:</span>
              <span className="legend-step seg">1. SEGMENT</span>
              <span>→</span>
              <span className="legend-step fld">2. FIELD ({parsed.fieldSep})</span>
              <span>→</span>
              <span className="legend-step rep">3. REPETITION ({parsed.repSep})</span>
              <span>→</span>
              <span className="legend-step cmp">4. COMPONENT ({parsed.compSep})</span>
              <span>→</span>
              <span className="legend-step sub">5. SUB-COMP ({parsed.subCompSep})</span>
            </div>

            {filteredSegments.length === 0 ? (
              <div className="belt-empty">
                <ShieldAlert size={24} />
                <span>
                  {rawText.trim()
                    ? 'No tree nodes matched your search.'
                    : 'Memory wiped clean! Paste a synthetic HL7v2 message or pick a sample above.'}
                </span>
              </div>
            ) : (
              <div className="hl7-tree-root">
                {filteredSegments.map((seg) => {
                  const segKey = `seg-${seg.lineNumber}`;
                  const segOpen = isExpanded(segKey);
                  const segRepCount = seg.fields.filter((f) => f.hasRepetitions).length;
                  const segSubCount = seg.fields.filter((f) =>
                    f.repetitions.some((r) => r.components.some((c) => c.hasSubComponents))
                  ).length;

                  return (
                    <article
                      key={segKey}
                      className={`tree-segment-node ${segOpen ? 'is-open' : ''}`}
                      style={{ borderLeft: `9px solid ${seg.color}` }}
                    >
                      {/* LEVEL 1: SEGMENT HEADER (COLLAPSED BY DEFAULT) */}
                      <div
                        className="tree-segment-trigger"
                        onClick={() => toggleNode(segKey)}
                        role="button"
                        tabIndex={0}
                        aria-expanded={segOpen}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleNode(segKey);
                          }
                        }}
                      >
                        <span className={`tree-chevron ${segOpen ? 'open' : ''}`}>
                          <ChevronRight size={20} />
                        </span>

                        <span
                          className="belt-seg-badge"
                          style={{ background: seg.color }}
                        >
                          {seg.name}
                        </span>

                        <span className="belt-seg-desc">{seg.description}</span>

                        <div className="tree-seg-pills">
                          <span className="tree-count-pill">
                            {seg.fields.length} {seg.fields.length === 1 ? 'FIELD' : 'FIELDS'}
                          </span>
                          {segRepCount > 0 && (
                            <span className="tree-sep-tag rep">
                              <Repeat size={11} /> {segRepCount} REP ({parsed.repSep})
                            </span>
                          )}
                          {segSubCount > 0 && (
                            <span className="tree-sep-tag sub">
                              SUB-COMP ({parsed.subCompSep})
                            </span>
                          )}
                          <span className="tree-line-tag">LINE {seg.lineNumber}</span>
                        </div>
                      </div>

                      {/* LEVEL 2: FIELDS BRANCH */}
                      {segOpen && (
                        <div className="tree-children field-branch">
                          {seg.fields.map((field) => {
                            const fieldKey = `${segKey}-${field.path}`;
                            const rawCopyKey = `${fieldKey}-raw`;
                            const hasCompTree =
                              field.components.length > 1 ||
                              field.components.some((c) => c.hasSubComponents);
                            const isExpandableField = field.hasRepetitions || hasCompTree;
                            const fieldOpen = isExpanded(fieldKey);

                            if (!isExpandableField) {
                              // Simple scalar leaf field
                              return (
                                <div key={fieldKey} className="tree-branch-item">
                                  <div
                                    className={`tree-leaf-row field-leaf ${field.isPhiSensitive ? 'phi-hint' : ''}`}
                                  >
                                    <span className="tree-path-pill field">{field.path}</span>
                                    <span className="tree-field-name">
                                      {field.label}
                                      {field.isPhiSensitive && (
                                        <span className="phi-tag">PHI</span>
                                      )}
                                    </span>
                                    <button
                                      type="button"
                                      className="extracted-val-single"
                                      onClick={(e) => copyValue(rawCopyKey, field.rawValue, e)}
                                      title={`Click to copy ${field.path}`}
                                    >
                                      {field.rawValue}
                                    </button>
                                    <button
                                      type="button"
                                      className={`copy-raw-btn ${copiedId === rawCopyKey ? 'copied' : ''}`}
                                      onClick={(e) => copyValue(rawCopyKey, field.rawValue, e)}
                                    >
                                      {copiedId === rawCopyKey ? (
                                        <>
                                          <Check size={12} /> COPIED
                                        </>
                                      ) : (
                                        <>
                                          <Copy size={12} /> COPY RAW
                                        </>
                                      )}
                                    </button>
                                  </div>
                                </div>
                              );
                            }

                            // Expandable Composite / Repeating Field
                            return (
                              <div key={fieldKey} className="tree-branch-item">
                                <div
                                  className={`tree-node-bar field-node expandable ${field.isPhiSensitive ? 'phi-hint' : ''} ${field.hasRepetitions ? 'is-rep' : ''}`}
                                  onClick={() => toggleNode(fieldKey)}
                                  role="button"
                                  tabIndex={0}
                                  aria-expanded={fieldOpen}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                      e.preventDefault();
                                      toggleNode(fieldKey);
                                    }
                                  }}
                                >
                                  <span className={`tree-chevron ${fieldOpen ? 'open' : ''}`}>
                                    <ChevronRight size={16} />
                                  </span>
                                  <span className="tree-path-pill field">{field.path}</span>
                                  <span className="tree-field-name">
                                    {field.label}
                                    {field.isPhiSensitive && (
                                      <span className="phi-tag">PHI</span>
                                    )}
                                  </span>
                                  {field.hasRepetitions ? (
                                    <span className="tree-sep-tag rep">
                                      <Repeat size={11} /> REP SEPARATOR ({parsed.repSep}) •{' '}
                                      {field.repetitions.length}
                                    </span>
                                  ) : (
                                    <span className="tree-sep-tag comp">
                                      COMP ({parsed.compSep}) •{' '}
                                      {field.components.filter((c) => c.value).length}
                                    </span>
                                  )}
                                  <span className="tree-preview-val">{field.rawValue}</span>
                                  <button
                                    type="button"
                                    className={`copy-raw-btn ${copiedId === rawCopyKey ? 'copied' : ''}`}
                                    onClick={(e) => copyValue(rawCopyKey, field.rawValue, e)}
                                    title={`Copy raw HL7 value: ${field.rawValue}`}
                                  >
                                    {copiedId === rawCopyKey ? (
                                      <>
                                        <Check size={12} /> COPIED
                                      </>
                                    ) : (
                                      <>
                                        <Copy size={12} /> COPY RAW
                                      </>
                                    )}
                                  </button>
                                </div>

                                {/* LEVEL 3: REPETITIONS (~) OR COMPONENTS (^) */}
                                {fieldOpen &&
                                  (field.hasRepetitions ? (
                                    <div className="tree-children rep-branch">
                                      {field.repetitions.map((rep) => {
                                        const repKey = `${fieldKey}-rep-${rep.index}`;
                                        const repOpen = isExpanded(repKey);
                                        const repHasComps =
                                          rep.components.length > 1 ||
                                          rep.components.some((c) => c.hasSubComponents);

                                        if (!repHasComps) {
                                          return (
                                            <div key={repKey} className="tree-branch-item">
                                              <div className="tree-leaf-row rep-leaf">
                                                <span className="rep-badge">REP #{rep.index}</span>
                                                <button
                                                  type="button"
                                                  className="extracted-val-single"
                                                  onClick={(e) => copyValue(repKey, rep.rawValue, e)}
                                                >
                                                  {rep.rawValue}
                                                </button>
                                                <button
                                                  type="button"
                                                  className="raw-mini-copy"
                                                  onClick={(e) => copyValue(repKey, rep.rawValue, e)}
                                                >
                                                  {copiedId === repKey ? (
                                                    <>
                                                      <Check size={12} /> COPIED
                                                    </>
                                                  ) : (
                                                    <>
                                                      <Copy size={12} /> COPY REP
                                                    </>
                                                  )}
                                                </button>
                                              </div>
                                            </div>
                                          );
                                        }

                                        return (
                                          <div key={repKey} className="tree-branch-item">
                                            <div
                                              className="tree-node-bar rep-node expandable"
                                              onClick={() => toggleNode(repKey)}
                                              role="button"
                                              tabIndex={0}
                                              aria-expanded={repOpen}
                                              onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                  e.preventDefault();
                                                  toggleNode(repKey);
                                                }
                                              }}
                                            >
                                              <span className={`tree-chevron ${repOpen ? 'open' : ''}`}>
                                                <ChevronRight size={15} />
                                              </span>
                                              <span className="rep-badge">REP #{rep.index}</span>
                                              <span className="tree-sep-tag comp">
                                                COMP ({parsed.compSep}) •{' '}
                                                {rep.components.filter((c) => c.value).length}
                                              </span>
                                              <span className="tree-preview-val">{rep.rawValue}</span>
                                              <button
                                                type="button"
                                                className="raw-mini-copy"
                                                onClick={(e) => copyValue(repKey, rep.rawValue, e)}
                                              >
                                                {copiedId === repKey ? (
                                                  <>
                                                    <Check size={12} /> COPIED
                                                  </>
                                                ) : (
                                                  <>
                                                    <Copy size={12} /> COPY REP
                                                  </>
                                                )}
                                              </button>
                                            </div>

                                            {/* LEVEL 4 & 5: COMPONENTS (^) -> SUB-COMPONENTS (&) */}
                                            {repOpen &&
                                              renderComponentsBranch(
                                                rep.components,
                                                repKey,
                                                `${field.path}[${rep.index}]`
                                              )}
                                          </div>
                                        );
                                      })}
                                    </div>
                                  ) : (
                                    renderComponentsBranch(
                                      field.components,
                                      `${fieldKey}-rep-1`,
                                      field.path
                                    )
                                  ))}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: QUICK FHIR R4 BUNDLE PREVIEW */}
        {activeTab === 'fhir' && (
          <div className="belt-code-box">
            <div className="belt-code-top">
              <span className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 800 }}>
                LIVE IN-MEMORY FHIR® R4 BUNDLE (PATIENT + ENCOUNTER + OBX + AL1)
              </span>
              <button
                type="button"
                className="belt-chip-btn"
                onClick={(e) => copyValue('fhir-json', fhirJson, e)}
              >
                {copiedId === 'fhir-json' ? <Check size={13} /> : <Copy size={13} />}
                {copiedId === 'fhir-json' ? 'COPIED!' : 'COPY JSON'}
              </button>
            </div>
            <pre className="belt-pre">{fhirJson}</pre>
          </div>
        )}

        {/* TAB 3: ACK & QUICK INTEROP DEV TOOLS */}
        {activeTab === 'tools' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <div className="belt-code-box">
              <div className="belt-code-top">
                <span className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 800 }}>
                  AUTO-GENERATED HL7® ACK (MSA|AA)
                </span>
                <button
                  type="button"
                  className="belt-chip-btn"
                  onClick={(e) => copyValue('ack-msg', ackText, e)}
                >
                  {copiedId === 'ack-msg' ? <Check size={13} /> : <Copy size={13} />}
                  {copiedId === 'ack-msg' ? 'COPIED!' : 'COPY ACK'}
                </button>
              </div>
              <pre className="belt-pre">{ackText}</pre>
            </div>

            <div className="belt-tools-grid">
              <div className="belt-tool-card">
                <div className="font-mono" style={{ fontSize: '0.74rem', fontWeight: 800 }}>
                  HL7 TIMESTAMP (LOCAL)
                </div>
                <div className="font-mono" style={{ fontSize: '1.1rem', fontWeight: 800, margin: '8px 0' }}>
                  {localTs}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="belt-chip-btn"
                    onClick={(e) => copyValue('ts-local', localTs, e)}
                  >
                    COPY
                  </button>
                  <button
                    type="button"
                    className="belt-chip-btn"
                    onClick={() => setTsTick((t) => t + 1)}
                  >
                    REFRESH
                  </button>
                </div>
              </div>

              <div className="belt-tool-card">
                <div className="font-mono" style={{ fontSize: '0.74rem', fontWeight: 800 }}>
                  HL7 TIMESTAMP (UTC)
                </div>
                <div className="font-mono" style={{ fontSize: '1.1rem', fontWeight: 800, margin: '8px 0' }}>
                  {utcTs}
                </div>
                <button
                  type="button"
                  className="belt-chip-btn"
                  onClick={(e) => copyValue('ts-utc', utcTs, e)}
                >
                  COPY UTC
                </button>
              </div>

              <div className="belt-tool-card">
                <div className="font-mono" style={{ fontSize: '0.74rem', fontWeight: 800 }}>
                  FHIR® / MSG CONTROL UUID v4
                </div>
                <div
                  className="font-mono"
                  style={{ fontSize: '0.84rem', fontWeight: 800, margin: '8px 0', wordBreak: 'break-all' }}
                >
                  {generatedUuid}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="belt-chip-btn"
                    onClick={(e) => copyValue('uuid', generatedUuid, e)}
                  >
                    COPY
                  </button>
                  <button
                    type="button"
                    className="belt-chip-btn"
                    onClick={(e) => {
                      setGeneratedUuid(makeUuid());
                      onTriggerSfx('NEW UUID!', e);
                    }}
                  >
                    GENERATE
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

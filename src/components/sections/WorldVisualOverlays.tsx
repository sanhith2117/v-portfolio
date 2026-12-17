import { useState } from 'react';
import {
  DNA_DISCOVERY_NOTES,
  PORTFOLIO_CONFIG,
  SHERLOCK_ILLUSTRATIVE_NODES,
} from '../../config/portfolio';

export function PhenopredictWorldVisual() {
  const [selectedCodonIdx, setSelectedCodonIdx] = useState<number>(0);
  const activeCodon = DNA_DISCOVERY_NOTES[selectedCodonIdx] ?? DNA_DISCOVERY_NOTES[0];

  return (
    <div className="world-overlay-card phenopredict-overlay" aria-label="Phenotype pipeline sequence">
      <div className="world-overlay-header">
        <span className="overlay-pill-label">Botanical Inference Visual</span>
        <span className="overlay-caption-badge">ILLUSTRATIVE VISUALIZATION</span>
      </div>

      <div className="codon-row" role="group" aria-label="DNA sequence stages">
        {DNA_DISCOVERY_NOTES.map((item, idx) => (
          <button
            key={item.codon}
            type="button"
            data-cursor="button"
            className={`codon-pill ${selectedCodonIdx === idx ? 'is-active' : ''}`}
            onClick={() => setSelectedCodonIdx(idx)}
          >
            <span className="codon-letter">{item.codon}</span>
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 320 140"
        className="pheno-bloom-svg"
        role="img"
        aria-label="Conceptual genetic sequence flowing to plant root illumination and trait chart"
      >
        <path
          d="M36 28 C82 48, 120 74, 160 112"
          className="pheno-vein-path"
          fill="none"
          stroke="#5CF2B0"
          strokeWidth="2"
        />
        <path
          d="M160 112 L160 46"
          stroke="#89BDA5"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <ellipse cx="144" cy="76" rx="14" ry="7" transform="rotate(-24 144 76)" fill="rgba(92,242,176,0.34)" stroke="#5CF2B0" />
        <ellipse cx="176" cy="68" rx="14" ry="7" transform="rotate(24 176 68)" fill="rgba(92,242,176,0.34)" stroke="#5CF2B0" />
        <circle cx="160" cy="40" r="14" fill="rgba(255, 166, 204, 0.28)" stroke="#ff96c5" strokeWidth="1.5" />
        <circle cx="160" cy="40" r="5" fill="#ffd978" />
        {/* Illustrative chart bars */}
        <rect x="220" y="76" width="12" height="32" rx="3" fill="#5CF2B0" opacity="0.72" />
        <rect x="240" y="54" width="12" height="54" rx="3" fill="#89BDA5" opacity="0.82" />
        <rect x="260" y="64" width="12" height="44" rx="3" fill="#ffd978" opacity="0.78" />
        <rect x="280" y="42" width="12" height="66" rx="3" fill="#5CF2B0" opacity="0.92" />
      </svg>

      <p className="world-overlay-readout">
        <strong>{activeCodon.codon}:</strong> {activeCodon.label}
      </p>
    </div>
  );
}

export function GarudaWorldVisual() {
  return (
    <div className="world-overlay-card garuda-overlay" aria-label="QR Verification and Gate Security">
      <div className="world-overlay-header">
        <span className="overlay-pill-label is-gold">QR Gate Pass Telemetry</span>
        <span className="overlay-caption-badge">4 INSTITUTIONS</span>
      </div>

      <div className="garuda-qr-scanner">
        <svg viewBox="0 0 88 88" className="qr-matrix-svg" aria-hidden="true">
          <rect x="4" y="4" width="80" height="80" rx="8" fill="#0d1411" stroke="#D9AC63" strokeWidth="1.5" />
          <rect x="14" y="14" width="18" height="18" fill="none" stroke="#D9AC63" strokeWidth="2.5" />
          <rect x="56" y="14" width="18" height="18" fill="none" stroke="#D9AC63" strokeWidth="2.5" />
          <rect x="14" y="56" width="18" height="18" fill="none" stroke="#D9AC63" strokeWidth="2.5" />
          <rect x="42" y="42" width="8" height="8" fill="#D9AC63" />
          <rect x="56" y="52" width="10" height="10" fill="#D9AC63" />
          <rect x="40" y="18" width="8" height="12" fill="#D9AC63" />
        </svg>
        <div className="qr-scan-beam" />
      </div>

      <p className="world-overlay-readout">
        Gate scanner verifies QR identity pass independently from the student leave workflow APIs.
      </p>
    </div>
  );
}

export function SherlockWorldVisual({
  activeStep,
  onSelectStep,
}: {
  activeStep: number;
  onSelectStep: (idx: number) => void;
}) {
  const note = SHERLOCK_ILLUSTRATIVE_NODES[activeStep] ?? SHERLOCK_ILLUSTRATIVE_NODES[0];

  return (
    <div className="world-overlay-card sherlock-overlay" aria-label="Illustrative attack timeline">
      <div className="world-overlay-header">
        <span className="overlay-pill-label is-coral">Attack Reconstruction Graph</span>
        <span className="overlay-caption-badge">ILLUSTRATIVE RECONSTRUCTION</span>
      </div>

      <svg
        viewBox="0 0 320 120"
        className="sherlock-graph-svg"
        role="img"
        aria-label="Illustrative multi-agent evidence correlation path"
      >
        <line x1="48" y1="62" x2="120" y2="36" stroke="#3cd0ff" strokeWidth="1.8" />
        <line x1="120" y1="36" x2="196" y2="76" stroke="#FF7A66" strokeWidth="2.2" />
        <line x1="196" y1="76" x2="272" y2="44" stroke="#FF7A66" strokeWidth="2.2" />
        {[
          { x: 48, y: 62, idx: 0 },
          { x: 120, y: 36, idx: 1 },
          { x: 196, y: 76, idx: 2 },
          { x: 272, y: 44, idx: 3 },
        ].map((n) => (
          <g
            key={n.idx}
            onClick={() => onSelectStep(n.idx)}
            style={{ cursor: 'pointer' }}
          >
            <circle
              cx={n.x}
              cy={n.y}
              r={activeStep === n.idx ? 13 : 9}
              fill={activeStep === n.idx ? 'rgba(255,122,102,0.28)' : 'rgba(60,208,255,0.16)'}
              stroke={activeStep === n.idx ? '#FF7A66' : '#3cd0ff'}
              strokeWidth="1.8"
            />
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              fill="#eef5f0"
              fontSize="10"
              fontWeight="700"
            >
              {n.idx + 1}
            </text>
          </g>
        ))}
      </svg>

      <p className="world-overlay-readout">{note}</p>
    </div>
  );
}

export function InteractiveSkillAtomOrbit({
  selectedCategoryId,
  onSelectCategory,
}: {
  selectedCategoryId: string | null;
  onSelectCategory: (id: string | null) => void;
}) {
  return (
    <div className="skills-orbit-panel" role="group" aria-label="Interactive skill disciplines orbit">
      <div className="atom-core-ring">
        <span className="atom-core-label">CORE</span>
      </div>
      <div className="atom-orb-cloud">
        {PORTFOLIO_CONFIG.skills.map((cat, idx) => {
          const isSelected = selectedCategoryId === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              data-cursor="grab"
              className={`atom-category-orb ${isSelected ? 'is-selected' : ''}`}
              style={{ animationDelay: `${idx * 0.4}s` }}
              onMouseEnter={() => onSelectCategory(cat.id)}
              onClick={() => onSelectCategory(isSelected ? null : cat.id)}
            >
              <span className="atom-orb-dot" aria-hidden="true" />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

import React from 'react';
import { EvidenceLevel } from '../types';

const LABELS: Record<EvidenceLevel, string> = {
  primary: 'Primary Record',
  secondary: 'Secondary / Geni',
  family: 'Family Memory',
  hypothesis: 'Hypothesis',
};

export const EvidenceBadge: React.FC<{ level: EvidenceLevel; compact?: boolean }> = ({ level, compact }) => {
  return (
    <span className={`badge badge-${level}`} title={LABELS[level]}>
      <span className="badge-dot" />
      {compact ? (level === 'primary' ? 'Primary' : level === 'secondary' ? 'Geni' : level === 'family' ? 'Family' : 'Lead') : LABELS[level]}
    </span>
  );
};

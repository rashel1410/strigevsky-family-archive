import React from 'react';
import { useLang } from '../i18n/LanguageContext';
import { EvidenceLevel } from '../types';

export const EvidenceBadge: React.FC<{ level: EvidenceLevel; compact?: boolean }> = ({ level, compact }) => {
  const { ui } = useLang();
  return (
    <span className={`badge badge-${level}`} title={ui.evidenceFull[level]}>
      <span className="badge-dot" />
      {compact ? ui.evidenceCompact[level] : ui.evidenceFull[level]}
    </span>
  );
};

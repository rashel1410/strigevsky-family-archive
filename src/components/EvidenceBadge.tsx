import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { EvidenceLevel } from '../types';

export const EvidenceBadge: React.FC<{ level: EvidenceLevel; compact?: boolean }> = ({ level, compact }) => {
  const { ui } = useLang();
  return (
    <span className={`badge badge-${level}`} title={ui.evidenceFull[level]}>
      {level === 'primary' ? <CheckCircle2 size={12} strokeWidth={2.4} /> : <span className="badge-dot" />}
      {compact ? ui.evidenceCompact[level] : ui.evidenceFull[level]}
    </span>
  );
};

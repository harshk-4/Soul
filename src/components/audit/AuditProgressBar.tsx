'use client';

import React from 'react';
import { DimensionInfo } from '@/content/auditQuestions';
import { useLanguage } from '@/components/providers/LanguageProvider';

export interface AuditProgressBarProps {
  currentQuestion: number;
  totalQuestions: number;
  currentDimension: DimensionInfo;
}

export function AuditProgressBar({
  currentQuestion,
  totalQuestions,
  currentDimension,
}: AuditProgressBarProps) {
  const { t } = useLanguage();
  const percentage = Math.round((currentQuestion / totalQuestions) * 100);
  const localizedDim = t.audit.dimensions[currentDimension.id];

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between text-xs font-sans">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-tertiary" />
          <span className="font-semibold uppercase tracking-wider text-primary">
            {localizedDim?.name ?? currentDimension.name}
          </span>
        </div>
        <span className="text-on-surface-variant font-medium">
          {t.audit.ui.questionLabel} {currentQuestion} {t.audit.ui.of} {totalQuestions} ({percentage}%)
        </span>
      </div>

      {/* Hairline Progress Track */}
      <div className="w-full h-1.5 bg-surface-alt rounded-full overflow-hidden border border-border-alt">
        <div
          className="h-full bg-primary transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default AuditProgressBar;

'use client';

import { useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DateRange, ReportLevel } from '@/lib/types';

interface ReportFiltersProps {
  adAccountId: string;
  dateRange: DateRange;
  level: ReportLevel;
  accountOptions: Array<{ label: string; value: string }>;
  onAdAccountChange: (value: string) => void;
  onDateRangeChange: (range: DateRange) => void;
  onLevelChange: (value: ReportLevel) => void;
  onSubmit: () => void;
  isLoading?: boolean;
}

export const ReportFilters = ({
  adAccountId,
  dateRange,
  level,
  accountOptions,
  onAdAccountChange,
  onDateRangeChange,
  onLevelChange,
  onSubmit,
  isLoading,
}: ReportFiltersProps) => {
  const levelOptions: Array<{ label: string; value: ReportLevel }> = useMemo(
    () => [
      { label: '캠페인', value: 'campaign' },
      { label: '광고 세트', value: 'adset' },
      { label: '광고', value: 'ad' },
    ],
    []
  );

  return (
    <div className="flex flex-col gap-4 rounded-lg border p-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <select
          value={adAccountId}
          onChange={(event) => onAdAccountChange(event.target.value)}
          className="h-10 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="" disabled>
            광고 계정 선택
          </option>
          {accountOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <Input
          type="date"
          value={dateRange.startDate}
          onChange={(event) =>
            onDateRangeChange({ ...dateRange, startDate: event.target.value })
          }
        />

        <Input
          type="date"
          value={dateRange.endDate}
          onChange={(event) =>
            onDateRangeChange({ ...dateRange, endDate: event.target.value })
          }
        />

        <select
          value={level}
          onChange={(event) => onLevelChange(event.target.value as ReportLevel)}
          className="h-10 rounded-md border border-input bg-background px-3 text-sm"
        >
          {levelOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-end">
        <Button onClick={onSubmit} disabled={isLoading}>
          리포트 조회
        </Button>
      </div>
    </div>
  );
};

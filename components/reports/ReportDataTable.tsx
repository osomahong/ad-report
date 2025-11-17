import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ReportLevel, ReportRow } from '@/lib/types';

interface Column {
  key: keyof ReportRow | 'ctrPct';
  label: string;
}

const baseColumns: Column[] = [
  { key: 'date', label: '날짜' },
  { key: 'impressions', label: '노출수' },
  { key: 'clicks', label: '클릭수' },
  { key: 'spend', label: '지출' },
  { key: 'conversions', label: '전환' },
  { key: 'ctrPct', label: 'CTR' },
  { key: 'cpc', label: 'CPC' },
  { key: 'cpa', label: 'CPA' },
  { key: 'roas', label: 'ROAS' },
];

const levelColumns: Record<ReportLevel, Column[]> = {
  campaign: [{ key: 'campaignName', label: '캠페인' }],
  adset: [
    { key: 'campaignName', label: '캠페인' },
    { key: 'adsetName', label: '광고세트' },
  ],
  ad: [
    { key: 'campaignName', label: '캠페인' },
    { key: 'adsetName', label: '광고세트' },
    { key: 'adName', label: '광고' },
  ],
};

const numberFormatter = new Intl.NumberFormat('ko-KR');
const currencyFormatter = new Intl.NumberFormat('ko-KR', {
  style: 'currency',
  currency: 'KRW',
  maximumFractionDigits: 0,
});
const percentFormatter = new Intl.NumberFormat('ko-KR', {
  style: 'percent',
  maximumFractionDigits: 2,
});

interface Props {
  rows: ReportRow[];
  level: ReportLevel;
}

const formatValue = (key: Column['key'], row: ReportRow) => {
  const value = key === 'ctrPct' ? row.ctr : (row[key as keyof ReportRow] as number | string);
  if (typeof value === 'string') return value || '-';

  if (!Number.isFinite(value)) return '-';

  switch (key) {
    case 'spend':
      return currencyFormatter.format(value);
    case 'ctrPct':
      return percentFormatter.format(value);
    case 'cpc':
    case 'cpa':
      return currencyFormatter.format(value);
    case 'roas':
      return value.toFixed(2);
    default:
      return numberFormatter.format(value);
  }
};

export const ReportDataTable = ({ rows, level }: Props) => {
  const columns = [...levelColumns[level], ...baseColumns];

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.key}>{column.label}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={`${row.date}-${row.campaignId}-${row.adsetId}-${row.adId}`}>
              {columns.map((column) => (
                <TableCell key={column.key}>{formatValue(column.key, row)}</TableCell>
              ))}
            </TableRow>
          ))}
          {!rows.length && (
            <TableRow>
              <TableCell colSpan={columns.length} className="text-center text-sm text-muted-foreground">
                데이터가 없습니다.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

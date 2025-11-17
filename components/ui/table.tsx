import {
  HTMLAttributes,
  TableHTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
} from 'react';

type TableProps = TableHTMLAttributes<HTMLTableElement>;
type TableSectionProps = HTMLAttributes<HTMLTableSectionElement>;
type TableRowProps = HTMLAttributes<HTMLTableRowElement>;
type TableCellProps = TdHTMLAttributes<HTMLTableCellElement>;
type TableHeadProps = ThHTMLAttributes<HTMLTableCellElement>;

export const Table = ({ className, ...props }: TableProps) => (
  <table className={`w-full caption-bottom text-sm ${className ?? ''}`.trim()} {...props} />
);

export const TableHeader = ({ className, ...props }: TableSectionProps) => (
  <thead className={className} {...props} />
);

export const TableBody = ({ className, ...props }: TableSectionProps) => (
  <tbody className={className} {...props} />
);

export const TableRow = ({ className, ...props }: TableRowProps) => (
  <tr className={`border-b transition-colors hover:bg-muted/50 ${className ?? ''}`.trim()} {...props} />
);

export const TableHead = ({ className, ...props }: TableHeadProps) => (
  <th
    className={`h-12 px-4 text-left align-middle font-medium text-muted-foreground ${className ?? ''}`.trim()}
    {...props}
  />
);

export const TableCell = ({ className, ...props }: TableCellProps) => (
  <td className={`p-4 align-middle ${className ?? ''}`.trim()} {...props} />
);

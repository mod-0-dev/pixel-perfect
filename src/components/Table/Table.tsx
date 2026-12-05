import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';

import { cx } from '../../internal/cx';
import type { Size } from '../../types';
import type { SplitCollapse } from '../Split/Split';

/**
 * A semantic table in a named region that scrolls (spec §1). The native
 * element's semantics — a screen reader announces the header with the
 * cell — and nothing that needs a data layer: sorting and selection are
 * hooks the consumer's client component decides (`sort`, `selected`).
 *
 * THE REGION IS FOCUSABLE AND NAMED (spec §1, §2): a keyboard user must be
 * able to scroll a table wider than its box, and a Server Component
 * cannot know whether this one is, so the tab stop is always there and
 * always says what it is. The name is the caption's, by one `useId` —
 * which is why `caption` is a prop of the root and not a part: there is
 * no context on the server to hand an id across.
 *
 * STACKED BELOW A WIDTH, ON REQUEST (spec §6, D-115): with `collapseBelow`,
 * a region narrower than the threshold draws each row as a block — the
 * first cell its title, every other cell its `label` beside its value —
 * by its own container query, never the viewport. Off by default: D-081's
 * region that scrolls stays what a table is unless the consumer asks.
 *
 * EVERY PART STATES ITS TABLE ROLE: stacking changes the parts' `display`,
 * and an engine that derives a cell's role from its layout drops the table
 * with it. A part cannot know its root's mode (there is no context on the
 * server), so the roles are stated always; on a native table they restate
 * what is already there.
 *
 * Sizing contract: fill — the region takes its parent's width; the table
 * inside is stretched by the region's grid, never by a width (spec §3).
 * RSC: server. Spec: docs/specs/Table.md
 */

export type TableAlign = 'start' | 'center' | 'end';
export type TableSort = 'ascending' | 'descending' | 'none';

type TableBase = Omit<ComponentPropsWithoutRef<'div'>, 'role' | 'aria-label' | 'aria-labelledby'> & {
  /** The row's density. */
  size?: Size;
  /** Every even body row on the sunken surface. */
  striped?: boolean;
  /**
   * Below this width of the region itself, each row is drawn as a block: the
   * first cell as its title, the others as their `label` beside their value.
   * The thresholds are `Split`'s. Default `never`: the region scrolls (spec §6).
   */
  collapseBelow?: SplitCollapse;
  /** Attributes for the `<table>` element itself, for the rare one that belongs there. */
  tableProps?: Omit<ComponentPropsWithoutRef<'table'>, 'children'>;
};

/** One of `caption`, `aria-label` and `aria-labelledby` is required: the region is named by it. */
export type TableProps = TableBase &
  (
    | { caption: ReactNode; 'aria-label'?: never; 'aria-labelledby'?: never }
    | { 'aria-label': string; caption?: never; 'aria-labelledby'?: never }
    | { 'aria-labelledby': string; caption?: never; 'aria-label'?: never }
  );

export const Table = forwardRef<HTMLDivElement, TableProps>(function Table(
  { size = 'md', striped = false, collapseBelow = 'never', tableProps, className, children, ...rest },
  ref,
) {
  const {
    caption,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    ...props
  } = rest as {
    caption?: ReactNode;
    'aria-label'?: string;
    'aria-labelledby'?: string;
  } & Omit<TableBase, 'size' | 'striped' | 'collapseBelow' | 'tableProps' | 'className' | 'children'>;

  const captionId = useId();
  const hasCaption = caption !== undefined && caption !== null && caption !== false;

  return (
    <div
      ref={ref}
      role="region"
      tabIndex={0}
      className={cx('pp-table', className)}
      data-size={size}
      data-striped={striped ? '' : undefined}
      data-collapse-below={collapseBelow === 'never' ? undefined : collapseBelow}
      {...(hasCaption ? { 'aria-labelledby': captionId } : {})}
      {...(ariaLabel !== undefined ? { 'aria-label': ariaLabel } : {})}
      {...(ariaLabelledby !== undefined ? { 'aria-labelledby': ariaLabelledby } : {})}
      {...props}
    >
      <table role="table" {...tableProps} className={cx('pp-table__table', tableProps?.className)}>
        {hasCaption ? (
          <caption id={captionId} className="pp-table__caption">
            {caption}
          </caption>
        ) : null}
        {children}
      </table>
    </div>
  );
});

// ---------------------------------------------------------------------------
// Sections

export interface TableHeaderProps extends ComponentPropsWithoutRef<'thead'> {}

export const TableHeader = forwardRef<HTMLTableSectionElement, TableHeaderProps>(function TableHeader(
  { className, ...props },
  ref,
) {
  return <thead ref={ref} role="rowgroup" className={cx('pp-table__header', className)} {...props} />;
});

export interface TableBodyProps extends ComponentPropsWithoutRef<'tbody'> {}

export const TableBody = forwardRef<HTMLTableSectionElement, TableBodyProps>(function TableBody(
  { className, ...props },
  ref,
) {
  return <tbody ref={ref} role="rowgroup" className={cx('pp-table__body', className)} {...props} />;
});

export interface TableFooterProps extends ComponentPropsWithoutRef<'tfoot'> {}

export const TableFooter = forwardRef<HTMLTableSectionElement, TableFooterProps>(function TableFooter(
  { className, ...props },
  ref,
) {
  return <tfoot ref={ref} role="rowgroup" className={cx('pp-table__footer', className)} {...props} />;
});

// ---------------------------------------------------------------------------
// Row and cells

export interface TableRowProps extends ComponentPropsWithoutRef<'tr'> {
  /**
   * The row is selected: `data-state="selected"` and the accent tone scope,
   * so the surface paints in the accent ramp with no colour named here.
   * No `aria-selected` — not allowed on a row outside a grid; the consumer's
   * Checkbox in the row carries the state for assistive technology (spec §5).
   */
  selected?: boolean;
}

export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(function TableRow(
  { selected = false, className, ...props },
  ref,
) {
  return (
    <tr
      ref={ref}
      role="row"
      className={cx('pp-table__row', className)}
      data-state={selected ? 'selected' : undefined}
      data-pp-tone={selected ? 'accent' : undefined}
      {...props}
    />
  );
});

/** `align` is ours, logical (`start | end`), and replaces the deprecated HTML attribute of the same name. */
export interface TableHeadProps extends Omit<ComponentPropsWithoutRef<'th'>, 'align'> {
  align?: TableAlign;
  /** How the column is sorted, written as `aria-sort`. The button that changes it is yours, inside. */
  sort?: TableSort;
}

export const TableHead = forwardRef<HTMLTableCellElement, TableHeadProps>(function TableHead(
  { align, sort, scope = 'col', className, ...props },
  ref,
) {
  return (
    <th
      ref={ref}
      scope={scope}
      role={scope === 'row' || scope === 'rowgroup' ? 'rowheader' : 'columnheader'}
      className={cx('pp-table__head', className)}
      data-align={align}
      {...(sort !== undefined ? { 'aria-sort': sort } : {})}
      {...props}
    />
  );
});

export interface TableCellProps extends Omit<ComponentPropsWithoutRef<'td'>, 'align'> {
  align?: TableAlign;
  /** The cell holds prose and may wrap. By default a cell does not: an id or a date broken across lines is worse than a region that scrolls. */
  wrap?: boolean;
  /**
   * The column's name, shown beside the value when the table is stacked
   * (`collapseBelow`) and hidden while it is a table, where the column's
   * head says it. Usually the head's own text. Leave it off the first cell,
   * which is the row's title, and off a cell that names itself, such as a
   * button (spec §6).
   */
  label?: ReactNode;
}

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(function TableCell(
  { align, wrap = false, label, className, children, ...props },
  ref,
) {
  const hasLabel = label !== undefined && label !== null && label !== false;
  return (
    <td
      ref={ref}
      role="cell"
      className={cx('pp-table__cell', className)}
      data-align={align}
      data-wrap={wrap ? '' : undefined}
      {...props}
    >
      {hasLabel ? (
        <>
          <span className="pp-table__label">{label}</span>
          <div className="pp-table__value">{children}</div>
        </>
      ) : (
        children
      )}
    </td>
  );
});

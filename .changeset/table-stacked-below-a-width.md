---
"@mod-0-dev/pixel-perfect": minor
---

`Table` can stack its rows on a narrow width instead of scrolling. Set `collapseBelow` (`sm` 30rem, `md` 45rem, `lg` 60rem, the thresholds `Split` and `AppShell` use; default `never`) and give every cell but the first a `label`, usually its column's heading. Below that width of the table's own box (a container query, not the viewport) the heading row is hidden and each row becomes a block: the first cell its title, every other cell its label beside its value. Wider, it is the same table as before and the labels are hidden. Off by default, so a table that does not ask is unchanged.

Every table part now renders its explicit ARIA role (`table`, `rowgroup`, `row`, `columnheader` or `rowheader`, `cell`), so a stacked table stays a table to assistive technology in browsers that drop table semantics when the layout changes. On a table laid out as a table, the roles restate what the elements already say. A `role` you pass on a part still wins.

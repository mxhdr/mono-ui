# Component recipes

Adapt these recipes to the project’s own primitives. For shadcn with Base UI, add missing components as needed with `npx shadcn@latest add <name>`. They inherit the tokens; apply these changes. Base UI composes with the `render` prop, not `asChild`.

## Forms
- `Field`, `FieldLabel`, `FieldDescription`, `FieldError`. Visible label above every control; a placeholder is an example, not a label.
- Inputs including search use `glass mono-field h-9 rounded-full px-4`. Textareas use `glass mono-field rounded-card p-3`. For grouped fields put the stroke on the wrapper alone and use a transparent, borderless input. Remove conflicting default rings, shadows and focus borders. Keep visible keyboard focus on independent child buttons.
- Use the same 0.875rem placeholder on standalone and grouped search fields. On touch devices keep the input at 1rem or larger. Check that the hint fits and the control stays the same height when typing.
- One column. Error beside its field, saying how to fix it; focus the first invalid field on submit.
- Keep submit enabled until the request starts, then `loading`. Never block paste. Set `type`, `inputMode`, `autoComplete`.

## Icons
- Default to GitHub Octicons. For React use named imports from `@primer/octicons-react` and `<SearchIcon size={16} aria-hidden="true" />` beside a label. Give icon-only buttons an accessible name. Use the native 24px variant for larger placements where available. Keep generated controls and custom controls consistent.
- Prefer outline silhouettes made from unified filled paths. Avoid adding a stroke to filled glyphs. For custom artwork union overlapping outlines while preserving cutouts. If a deliberate existing family must stay, prefer its small-size variants and replace only problematic glyphs with compatible shapes.
- Use opaque neutral color tokens for muted icons. For transparency fade the entire SVG once. Avoid translucent per-path fills and strokes. Check inherited color alpha as well. Group opacity alone cannot repair uneven antialiasing or malformed geometry.
- Keep SVGs block-level, nonshrinking and at their native dimensions. Check the resting bounding box for fractional placement at 100%. Adjust layout spacing when practical. Preserve the whole-button press. Avoid persistent transforms, blur, sharpening, forced crispEdges and global stroke overrides.
- Set size on the icon itself. Avoid descendant size utilities that squeeze a 24px drawing into a 16px box. For plain SVG preserve the original viewBox and use matching width and height, fill="currentColor" and stroke="none" for filled outlines. Keep the theme rule scoped to Octicons.
- Inspect crosses, diagonals, corners and circular joins at normal size first. If a spike remains at high zoom, choose a cleaner glyph. If it vanishes, compare native sizes and pixel alignment before editing artwork.

## Buttons and tabs
- For labeled buttons use the supplied Button or `buttonVariants`. Center the icon and label as one inline-flex group with an 8px gap, 20px line height and a nonshrinking 16px block SVG. Keep metrics fixed across states. Avoid baseline offsets and individual transforms.
- Apply `mono-press` once to the whole button. Remove competing active transforms and press handlers. For pill tabs use `mono-pill mono-press inline-flex shrink-0 items-center justify-center h-9 px-4 whitespace-nowrap rounded-full` and aria-selected or aria-current. Keep padding, font weight and height constant. Allow horizontal scrolling when needed. Avoid shared layout indicators, percentage radii and width interpolation.

## Dropdowns
- Use shadcn Select (value) or DropdownMenu (action) with its accessible primitive, portal and positioning. Use `mono-field mono-trigger glass mono-press inline-flex items-center justify-center gap-2 leading-5 h-9 rounded-full px-4` on the trigger with a chevron. Put `mono-trigger` and the expanded state on the same control. Use `aria-expanded="true"` as the source of truth or the primitive’s open attribute when aria-expanded is absent. Never infer open from focus, a selected value or a pointer press.
- Use the same `--control-stroke` token as search and text fields. Remove competing stock focus borders, rings and shadows. Keep the idle stroke after selection, outside dismissal and Escape, even when focus returns. Preserve the separate keyboard focus cue. Avoid forced blur and timers. For editable comboboxes keep text focus on the input and popup state on the disclosure button.
- Apply `glass-overlay mono-popup rounded-card p-1` to the popup, at least trigger width with a 4px gap. Replace default item fills with `mono-option rounded-inner px-3 py-2`. Reserve space for a check on the selected value. Preserve disabled states, arrow navigation, typeahead, Enter, Escape and focus return. Inspect the open popup in both themes.

## Tables
- Sit directly on a surface, no outer box inside a Panel. 44px rows, spacing or straight inset dividers, no zebra, no vertical lines.
- Header: 12px, medium, muted, sentence case. Numbers right-aligned and `tabular-nums`.
- Use `mono-table` on the table and `mono-row` on each body row with 12px horizontal cell padding, separate borders and 6px vertical spacing with no horizontal gaps. Keep row and cell backgrounds clear at rest and remove competing hover utilities. Use `mono-list` on the list container or set a single 2px row gap on an existing grid or vertical flex layout. Use `mono-row` and the same padding for list items. Paint only the cells in a table or the item in a list. Remove decorative edge shadows and borders. If separators are needed, draw straight lines independently of the rounded fill, inset beyond its corners. Keep keyboard focus visible. Row actions in a `…` menu with an `aria-label`.
- Mobile: drop low-value columns or switch to a list. Only the table may scroll sideways, never the page.

## Overlays
- Dialog, Popover, DropdownMenu, Toast: `glass-overlay rounded-card`, 1 layer at a time.
- Scrim `bg-black/50`. Dialog padding 20px, actions bottom right, primary last.
- Apply `mono-popup` only to the inner dropdown surface. Fade with 4px of vertical travel toward the trigger on exit and reverse on entry. Set `--mono-y` to -4px below the trigger or 4px above it. Remove stock zoom and sideways slide effects.
- Keep positioning on a separate wrapper. Anchor to an unscaled box if the trigger shrinks on press. Keep width and horizontal alignment stable during exit, including when selection changes the label. Check selection, outside clicks, Escape and rapid toggles for drift. If surrounding content also moves, check scrollbar compensation when scroll lock changes.
- Use `mono-modal` for a centered dialog and `mono-scrim` for its backdrop. Fade the dialog from 0.97 scale and 6px below center over 160ms. Fade the entire backdrop evenly over the same 160ms, starting immediately with the dialog. Keep centering and portal positioning on a separate wrapper.

## Motion and mounting
- Use one motion layer per surface. Remove conflicting stock animations. Map the primitive’s starting and ending attributes or data-state="closed" onto the animated node. Keep it mounted through exit using the primitive’s presence support or wait for its transitions to finish before unmounting. Handle interruptions, reduced motion and zero-duration exits. Avoid immediate display:none, fixed timers and delayed navigation.
- Use `mono-collapse` on a persistent, nonshrinking in-flow panel. Set --mono-size to its expanded width and --mono-rail to the collapsed width (default zero). Toggle data-state between open and closed. Keep inner content at a fixed width to avoid text reflow. Use `mono-drawer` for an overlay panel instead, with --mono-x set to -100% on the left or 100% on the right. Restore focus and make hidden content inert.
- Apply `mono-page` to newly mounted route content only. Keep persistent controls stationary. Skip initial load, filtering, typing and ordinary rerenders. Use a single 150ms opacity fade with no translation or navigation delay.
- Destructive: name the thing and the consequence ("Delete project Atlas?"), or offer Undo instead.

## Metrics
- Only numbers someone acts on. Put related ones in one surface split by dividers rather than a row of identical cards.
- Label 13px muted, value 28px semibold `tabular-nums`. A change needs a comparison period ("+4% vs last week").

## Charts
- `chart` component. Grayscale `--chart-1..5`; tell series apart with direct labels, line style or pattern, not hue.
- At most 3 series. Horizontal gridlines only, using `--border`. Axis text 12px muted. Zero baseline for bars.
- Give each chart a text summary or table alternative.

## States (every data view)
- Loading: `Skeleton` in the final layout's shape, so nothing jumps.
- Empty: `Empty` with a plain heading, one sentence and one action. No illustration.
- For a failed load, place the message and Retry button together in a `flex flex-wrap items-center gap-3` group with 16px vertical breathing room inside the existing surface. Give the message `m-0 min-w-0 text-destructive leading-5` and role="alert" for new failures. Keep the action neutral, intrinsic-width and aligned to the start on wrap. Avoid absolute positioning and full-width buttons. Keep field validation beside its field.
- Long content: `min-w-0` with `truncate` or `break-words`; test a 60-character name and 1,000 rows (paginate or virtualize).

## Copy
- Verb first: "Create invoice", not "Submit". Sentence case. No exclamation marks, no "successfully".
- Say what the thing does. Numerals for counts. Locale-aware dates and money through `Intl`.
- Menu items that open a follow-up, and in-progress labels, end with `…`.

## Data and navigation
- Filters, tabs and pagination live in the URL.
- Links are `<Link>`, actions are `<button>`.
- Server Components by default; `"use client"` only on the interactive leaf.

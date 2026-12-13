# Component recipes

Adapt these recipes to the project’s own primitives. For shadcn with Base UI, add missing components as needed with `npx shadcn@latest add <name>`. They inherit the tokens; apply these changes. Base UI composes with the `render` prop, not `asChild`.

## Input and layout
- Use a pointer for enabled actions, text cursor for editable text, grab/grabbing for draggable handles and the correct resize axis on splitters. Plain rows keep the default cursor. Match the cursor to the clickable area.
- Prefer native disabled attributes. For custom controls guard click, Enter, Space and any shortcuts in logic. ARIA alone does not prevent activation. Apply the disabled treatment once on the control, with `--disabled-opacity` and a not-allowed cursor. Keep explanations readable outside it. Use `mono-enabled:hover:*` in the Tailwind theme. Preserve focus for temporary loading states and reserve the original label width.
- Provide touch and keyboard access to information revealed on hover. Restrict hover styling to hover-capable pointers. On hybrid devices use the primitive's pointer type to clear hover after touch. Suppress tap flash only on controls with visible pressed feedback. Keep touch targets at least 44px, allow zoom and leave text selection intact.
- Use `mono-cluster` for icon-label pairs. Compare the visual centers of glyphs, badges, digits and text at actual size. Adjust shared line height, padding or icon choice before adding offsets. Use `mono-number` on numeric headers and values.
- Reserve a stable scrollbar gutter on the scrolling container. Avoid double compensation by scroll-lock libraries. Compare the position of persistent content before opening and after closing overlays. Use font metric adjustment or a matched fallback for web fonts. Reserve image dimensions and keep skeletons and pending actions the same size as their content.
- Give flex and grid children room to shrink with min-width: 0 and minmax(0, 1fr). Wrap action groups and use `mono-wrap` for long text. Use `mono-ellipsis` only for secondary labels with a keyboard and touch accessible way to see the full value. Keep important identifiers and errors readable. Contain wide tables in a local scroll region.

## Responsive layout and disclosure
- Rank the primary task, supporting context and occasional actions before choosing a breakpoint. Keep the first two visible. Move optional details into a labeled disclosure or overflow menu when space runs out. Keep active filters, errors and consequences visible. Preserve logical reading and keyboard order.
- Prefer content-width controls with minimum touch heights. Let long labels wrap and let groups break before controls collide. Size fields for plausible values and allow flexible columns to shrink. Avoid stretching every short action to full width.
- For inline expansion use the disclosure recipe below. A bare details toggle can snap open and closed. Use a button with aria-expanded and aria-controls or an equivalent accessible primitive. Keep collapsed content out of the tab order. If focus is inside a closing region, return it to the trigger.
- Static items get no pointer, lift, press or hover tint. A subtle table row fill may help track values across columns. Keep individual actions distinct.

## Expandable rows and accordions
- Use `assets/components/disclosure.tsx` (React 19) inside a cell or list item. Inline details push the following content down. Floating menus use the separate popup recipe. Use a stable key per item and a unique panel ID.
- Keep the panel mounted. Animate the grid track from 0fr to 1fr, opacity from 0 to 1 and the same chevron from right to down over the shared 200ms duration. Reverse from the current frame. Put all spacing inside the clipped child. Avoid hardcoded maximum heights, conditional rendering, hidden or display:none during transitions.
- Update expanded and inert states together. Return focus to the trigger before hiding a focused descendant. For a primitive with its own dimensions and transitions, adapt that mechanism instead of layering animations.
- Use `mono-table mono-expandable` with an appropriate colgroup or stable grid tracks. Let long details wrap within their assigned width. Top-align summary cells with matching 44px inner alignment boxes. When space is tight, use a full-width detail region below the summary. Animate inside a wrapper, never the table row itself. Preserve row gaps when closed.

## Typography, depth and images
- Use `mono-title` for large headings with balanced lines, 1.18 leading and -0.025em tracking. Check accents and line breaks with the real font. Keep small text and scripts that need natural spacing at their normal tracking.
- For parallel rounded edges, use `mono-inset` with --outer-radius and --inset measured to the inner edge, including any border. A 14px corner with 4px padding becomes 10px. Preserve pills. Use glass-overlay on floating content with mono-modal or mono-drawer for deeper shadows. Avoid stacking shadows.
- The theme supplies monochrome selection and a slim scrollbar on fine pointers. Use `mono-scroll` for nested scroll containers. Preserve platform scrolling, forced colors and selectable text.
- Reserve image dimensions with intrinsic width and height or `mono-media` and --media-ratio. Keep related thumbnails consistent. Set --media-position for the subject, or --media-fit to contain for diagrams, screenshots and logos. Use responsive sources. Load offscreen images lazily. Keep the main image eager.
- Provide meaningful alt text or empty alt for decoration. Replace broken images with a same-size neutral fallback or initials, preserving the accessible name. Avoid repeated retries. Use a matching placeholder during slow loads.

## Native fields
- Add `mono-native` to date, time, number and file inputs. Combine with `mono-field glass` for text-like fields. Use the theme's color-scheme for the system picker and number arrows. Keep locale, keyboard entry, step and validation behavior. Preserve the file selector and selected filename. Provide a wrapping filename summary for long names.
- Check autofill text, caret, fill and inset focus stroke together. Keep forced-color support. Browser-owned panels and file dialogs may retain system styling. Avoid hiding native affordances or using long transitions to conceal autofill.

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

## Context menus
- Use an accessible ContextMenu primitive for contextual actions. Match dropdowns with `mono-menu mono-popup glass-overlay rounded-card p-1` and `mono-option rounded-inner px-3 py-2`. Align checks, labels, shortcuts and submenu arrows. Respect disabled states and retain a visible keyboard highlight.
- Support right-click, Shift+F10 or the menu key, arrows, Enter and Escape with focus return. Provide an accessible visible action trigger for touch and keyboard. Preserve browser menus on editable text, links and ordinary content. Use collision detection with an 8px viewport inset. Flip submenus at edges and allow long menus to scroll.

## Tables
- Sit directly on a surface, no outer box inside a Panel. 44px rows, spacing or straight inset dividers, no zebra, no vertical lines.
- Header: 12px, medium, muted, sentence case. Numbers right-aligned and `tabular-nums`.
- Use `mono-table` on the table and `mono-row` on each body row with 12px horizontal cell padding, separate borders and 6px vertical spacing with no horizontal gaps. Keep row and cell backgrounds clear at rest and remove competing hover utilities. Use `mono-list` on the list container or set a single 2px row gap on an existing grid or vertical flex layout. Use `mono-row` and the same padding for list items. Paint only the cells in a table or the item in a list. Remove decorative edge shadows and borders. If separators are needed, draw straight lines independently of the rounded fill, inset beyond its corners. Keep keyboard focus visible. Row actions in a `…` menu with an `aria-label`.
- Mobile: move low-priority columns into accessible row details or switch to a list. Only the table may scroll sideways, never the page.

## Overlays
- Dialog, Popover, DropdownMenu, Toast: `glass-overlay rounded-card`, 1 layer at a time.
- Scrim `bg-black/50`. Dialog padding 20px, actions bottom right, primary last.
- Apply `mono-popup` only to the inner dropdown surface. Fade with 4px of vertical travel toward the trigger on exit and reverse on entry. Set `--mono-y` to -4px below the trigger or 4px above it. Remove stock zoom and sideways slide effects.
- Keep positioning on a separate wrapper. Anchor to an unscaled box if the trigger shrinks on press. Keep width and horizontal alignment stable during exit, including when selection changes the label. Check selection, outside clicks, Escape and rapid toggles for drift. If surrounding content also moves, check scrollbar compensation when scroll lock changes.
- Use `mono-modal` for a centered dialog and `mono-scrim` for its backdrop. Fade the dialog from 0.97 scale and 6px below center over 160ms. Fade the entire backdrop evenly over the same 160ms, starting immediately with the dialog. Keep centering and portal positioning on a separate wrapper.

## Dismissal and scroll restoration
- Use the overlay primitive’s outside-interaction API. Dismiss only the topmost eligible layer. Include portaled children and triggers in its boundary. Ignore drags that began inside, scrollbar gestures and the opening event. Never discard unsaved work on a stray click.
- Keep a dismissible modal backdrop in place through the closing click so it cannot activate content underneath. For transient menus, avoid replaying events and accidental activations. Allow intentional field focus changes. Escape returns focus to the opener without scrolling.
- Prefer browser or router scroll restoration. For custom scrollers, save position per history entry and container before leaving. Restore on Back or Forward after content is ready. For changing or virtualized lists use a stable item key and offset. Stop if the user scrolls. Avoid double restoration. Preserve the underlying offset across overlays, respect fragment targets and start genuinely new views at the top.

## Repeated input and cancellation
- Test Escape, outside press and history changes immediately after activation, before the first animation frame. Cancel pending opens on dismissal so an older event cannot reopen the popup. Dismiss stale overlays when the view changes.
- Keep reversible controls responsive during transitions. Use functional state updates or the primitive’s current state. Accept distinct presses without debouncing. Ignore held-key auto-repeat on single toggles while keeping arrow navigation and typing intact.
- When a focused control disappears or becomes inert, move focus to a logical surviving control unless the user already moved it. Prevent stale cleanup from stealing focus or unlocking another layer.
- For actions with side effects, guard against duplicate activation from the same gesture, including fast completions. Allow deliberate repeats and retries. For replaceable reads, abort superseded requests or ignore stale results including errors and cleanup. Clear delayed indicators on unmount.
- Cancel a drag on pointer cancellation or lost capture. Check rapid switches between targets, Escape during dismissal and release outside the starting control.

## Reordering
- Use `mono-handle` on a dedicated drag handle. Start dragging after a small movement threshold. Keep the source space reserved. Mark only valid destinations with `mono-drop` and data-drop="inside", "before" or "after". Use a positioned item wrapper for insertion lines.
- Reorder by stable IDs. Animate displaced items from their previous positions with `mono-reorder` or the drag library's transform transition. Keep the dragged item attached to the pointer without easing. Avoid simultaneous transforms on the same node. Disable movement for reduced motion.
- Support edge scrolling and keyboard or button-based movement. Announce the new position. Restore the previous order on Escape, invalid drop or save failure. Clear drag styles and keep focus on the moved item.

## Motion and mounting
- Reuse `--motion-feedback` for press, hover and focus, `--motion-page` for route content, `--motion-dialog` for dialogs and backdrops, `--motion-popup` for menus, `--motion-panel` for panels and `--motion-exit` for overlay exits. Use the corresponding enter, exit or panel easing token. Map these roles to existing project tokens when available. Honor reduced motion.
- Use one motion layer per surface. Remove conflicting stock animations. Map the primitive’s starting and ending attributes or data-state="closed" onto the animated node. Keep it mounted through exit using the primitive’s presence support or wait for its transitions to finish before unmounting. Preserve the mounted node and retarget its CSS transition from the current frame on reversal. Cancel stale close callbacks and verify the latest state before cleanup or focus return. Handle transition cancellation, reduced motion and zero-duration exits. Avoid immediate display:none, fixed timers and delayed navigation.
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
- Start work immediately. Mark the region aria-busy and guard duplicate submits immediately. Use the theme's --loading-delay (200ms) before showing a spinner or skeleton. The Button template uses mono-pending and mono-pending-label to swap visuals in place. Cancel pending indicators on completion or navigation. Never delay a result to finish an animation.
- For an initial load reserve the final geometry. Apply `mono-skeleton` to empty aria-hidden blocks matching real lines, rows and media. Use a quiet pulse without shimmer, static under reduced motion. Keep previous results visible during refresh. For long operations provide a concise status and real progress when measurable.
- Empty: `Empty` with a plain heading, one sentence and one action. No illustration.
- For a failed load, place the message and Retry button together in a `flex flex-wrap items-center gap-3` group with 16px vertical breathing room inside the existing surface. Give the message `m-0 min-w-0 text-destructive leading-5` and role="alert" for new failures. Keep the action neutral, intrinsic-width and aligned to the start on wrap. Avoid absolute positioning and full-width buttons. Keep field validation beside its field.
- Long content: `min-w-0` with `truncate` or `break-words`; test a 60-character name and 1,000 rows (paginate or virtualize).

## Copy
- If removing a sentence leaves the same choices, meaning and next step, remove it. Skip repeated headings, obvious instructions and filler introductions. Keep necessary labels, constraints, consequences and recovery guidance.
- Verb first: "Create invoice", not "Submit". Sentence case. No exclamation marks, no "successfully".
- Say what the thing does. Numerals for counts. Locale-aware dates and money through `Intl`.
- Menu items that open a follow-up, and in-progress labels, end with `…`.

## Data and navigation
- Keep shareable view state in the URL. Validate restored values against the current view and available data. Reset incompatible choices and keep active constraints discoverable.
- Treat optional persistence as fallible. If reading or saving preferences fails, keep the interface usable with in-memory defaults.
- For free-text search, derive matching and visible state from the same normalized query. Treat whitespace alone as empty and support meaningful display formats alongside raw values. Preserve significant characters and the user's input.
- Links are `<Link>`, actions are `<button>`.
- Server Components by default; `"use client"` only on the interactive leaf.

# Component recipes

Consult a recipe only after deciding the interface needs that component. Its placement and surrounding layout come from the brief. Class names refer to `assets/theme.css`. Match their visual behavior when using other styling systems.

## Controls and icons

- Keep primary buttons light in dark mode and dark in light mode. Use `--primary-hover` for a small shift toward the background and keep the label color unchanged.
- Pair `mono-fade` with `mono-press` on glass and ghost buttons for a 200ms fill and label fade. Keep ghost buttons borderless. For transparent hover targets, fade one persistent, pointer-transparent highlight layer. Avoid a second background transition on the same surface.
- If a standalone text-only button could pass for a label, use the `outline` variant (`mono-outline` with `mono-press`). Keep a muted 1px inset stroke visible at rest. On hover, ease only the stroke color. Keep keyboard focus distinct and leave inline links unboxed.
- Use `mono-press` once on the whole control. Keep scale in the transition list when combining styles. Check press and release on the rendered control. Keep label weight, padding and icon size constant across states. Center icon and label with `mono-cluster`, an 8px gap and 20px line height.
- In React, prefer `@primer/octicons-react` with opaque currentColor. Choose the native 16px or 24px drawing. Preserve filled paths without extra strokes. Fade the whole SVG together. Check joins at 100% zoom and avoid fractional placement or persistent scaling.
- For `mono-pill`, use `aria-current="page"` on the current page link and `aria-pressed` on toggle buttons. Keep the toggle label stable. The active fill stays visible when focus moves away.
- Use `mono-tabs` with one `mono-tab-thumb` on the tab list indicator. Slide it to the selected tab over 200ms. Keep tab targets stationary with a 4px gap. Fade hover only on unselected tabs. Let long groups scroll locally.
- Match cursors to actions. Keep hover effects on hover-capable pointers and provide visible pressed feedback on touch. Disable unavailable actions and apply the muted treatment once. Keep icon-only controls labeled.

## Fields and menus

- Give fields a clear label. Link it by ID so blank space around the label does not refocus the field. Use `mono-field-group` for an 8px gap between a stacked label and its control. Reserve space for validation feedback when it would shift nearby controls. Use `glass mono-field` on the input or its wrapper. Transition the existing 1px inset stroke on focus. Use `--control-stroke` for focused fields and expanded triggers. Remove competing rings only when visible keyboard focus remains. Use 14px hints and 16px editable text on touch devices.
- Use `mono-switch` for immediate on/off settings. Keep the track steady on hover and let the thumb stretch slightly as it slides. Style native radio buttons and checkboxes with `mono-choice`. Use a solid dot or check for selection and keep the entire label clickable.
- For sliders, place a native range input followed by `<i aria-hidden="true" />` inside `mono-range` and set `--progress` to the normalized percentage. Keep the value and step immediate. Track the pointer directly without delaying the thumb or fill.
- Use `mono-native` for date, number, time and file fields. Keep native affordances, readable autofill and theme-appropriate color schemes. When the picker itself needs styling, use an accessible calendar or time selector in the same floating surface as menus. Support keyboard selection, dismissal and focus return.
- Use a native select or accessible equivalent for a dropdown choice and a menu for actions. For custom controls, apply `mono-field mono-trigger glass` to the trigger. Keep the label and scale fixed through repeated clicks. Tie the active stroke to expansion. After selection or dismissal the stroke returns to idle even if the trigger regains focus.
- Use one shared dropdown surface for menus and selects with separate triggers and keyboard semantics. See `assets/components/dropdown.tsx`. Scope color overrides to the popup. Reserve space for checkmarks. Keep highlighted, selected and disabled states distinct. Context menus follow the same styling and need a visible alternative on touch.
- Anchor menus to a stable box. Keep the positioner separate from the animated surface. Fade with 4px vertical travel toward the trigger on exit and reverse on entry. Avoid horizontal motion and zoom. Keep menus within the viewport.

## Tables and disclosures

- Use `mono-table` and `mono-row` with a starting row height of 44px and 6px vertical gaps. Let rows grow when content wraps. Fade the rounded highlight evenly in both directions. Keep headers muted at 12px, cells padded 12px horizontally and numeric columns end-aligned with `mono-number`. Paint one continuous highlight across cells. Keep dividers clear of rounded corners.
- Use `mono-list` for compact lists with 2px gaps. Keep selectable rows borderless even when each row is a button. Use a subtle hover fill within each row and a checkmark or similar cue for selection. Keep noninteractive items still. A faint table highlight can help readers follow values across columns.
- If secondary columns crowd a narrow screen, consider expandable details. Keep any horizontal scrolling inside the table region.
- For inline expansion use `assets/components/disclosure.tsx` or equivalent. Keep the panel mounted while height, opacity and chevron animate together over 200ms. Clip the inner wrapper and put padding inside it so closed details take no space. Keep collapsed content out of the tab order. Anchor the trigger at the top of its region. In a bounded container, scroll excess content inside the padding. Avoid centering the growing group.
- Use `mono-expandable` with stable column widths. Animate inside a cell or a full-width detail region. Keep adjacent values aligned as the following rows move.

## Motion and overlays

- Use one transition per surface. Keep the element mounted through exit and allow it to reverse immediately. Avoid competing library animations. Map the primitive's open and close states to the theme selectors.
- Use `mono-collapse` for an in-flow panel and `mono-drawer` for an overlay. Match the drawer’s `data-edge` (left, right, top or bottom) to its anchored edge. Animate width or slide from that edge over 220ms. Keep panel contents from rewrapping during motion.
- Use `mono-page` for a 150ms fade on incoming content. Keep persistent controls stationary. Avoid replaying the entrance on ordinary updates.
- Outside press and Escape dismiss the top eligible layer. Prevent click-through and accidental loss of edits. Return focus to a useful control. Avoid scroll jumps or leftover backdrops. Restore the previous reading position on return.
- For reordering, use `mono-handle` and `mono-drop` with visible insertion lines. Follow the pointer directly and animate displaced items with `mono-reorder`. Support cancellation and a keyboard alternative.

## Dialogs

- Give each dialog an accessible name. Move focus inside on open and keep it within the active modal. Align the heading and close control. Use spacing to group related content. Add a subtle inset `mono-divider` only where a boundary would otherwise be unclear. A heading, its text and a related button usually belong together without dividers.
- Fade `mono-modal` and `mono-scrim` together in place, 160ms in and 120ms out. Animate opacity alone. Keep the panel size, position and content stable. Remove stock zoom, slide and independent child exits.
- Separate visibility from displayed content. Set the content when opening. On close change only the open flag. Keep the title, body, actions and values mounted through the last visible frame. Reset after the primitive finishes closing or on the next open. Avoid timers and ignore stale cleanup after reopening.
- Test close button, Escape, outside press where allowed and actions that dismiss. Check mid-exit for an empty shell or height jump, then reopen quickly and verify focus and content.

## Layout and media

- Use `mono-wrap` for long content. Limit `mono-ellipsis` to secondary text whose full value is accessible. Use `mono-scroll` on nested scrollers for thin neutral thumbs. Reserve a stable gutter for scrollable picker columns. Preserve monochrome text selection.
- Use `--corner-small`, `--corner-medium` and `--corner-pill` for consistent rounding. When panels help group content, start with 20px padding and 12px between panels. Use `mono-title` on large headings and `mono-inset` on concentric edges. Check line breaks and spacing with the actual font loaded.
- For compact rows with an image and text, start with 8px padding on all sides and an 8–12px gap. Center the text block vertically. Match the inset around the image on three sides and set `--inset` to that padding when using `mono-inset`.
- Reserve image space with `mono-media` or intrinsic dimensions. Keep related crops consistent, preserve the subject and contain images that must remain complete. Describe informative images in context, use empty alt text for decorative images and reserve the same space for fallbacks.
- When using charts, distinguish grayscale series with direct labels, patterns or line styles. Provide a readable summary and make values accessible without hover.

## Feedback and copy

- Acknowledge actions immediately. Delay visual loading indicators by 200ms to avoid flashes. Preserve button width. Use `mono-skeleton` blocks matching the final layout for initial loads. Keep existing content visible during refresh. Prevent accidental double activation while an action is pending.
- Explain empty states and offer a next step when one exists. Associate field errors with their inputs. Preserve entered values and keep recovery actions near the problem.
- Name the action and its consequence. Cut subtitles and instructions that repeat what the controls already say. Keep essential constraints and recovery guidance.

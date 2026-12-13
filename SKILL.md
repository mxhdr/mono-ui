---
name: mono-ui
description: "Apply the user’s monochrome UI preferences when designing, building, polishing or reviewing web interfaces and components across frameworks. Covers visual styling, interaction states, motion and accessibility. Skip backend-only tasks."
---

# Mono UI

Quiet, precise monochrome interfaces. Near-black (not pitch black), grays with zero hue, layers that sit close together, white as the only accent, thin inner outlines, pill controls.

## Priority

1. What the user says in this conversation.
2. An existing product's design system, if the repo has a deliberate one. Match it and say so.
3. This skill.

## Workflow

Resolve resource paths relative to this SKILL.md. Read only the files relevant to the request.

1. Identify the task a person came to do and the content they need first. Let those determine the layout. Omit sections that serve no purpose in this request. Inspect the existing components, styles, dependencies and project instructions. Ask only about unresolved choices that materially affect the result.
2. For design advice or review, apply the rules below and consult `references/slop.md` for common issues. Leave files unchanged unless edits are requested.
3. For implementation, keep the current stack and conventions. Read the relevant sections of `references/components.md`. Adapt the tokens and interaction rules in `assets/theme.css` and any useful examples in `assets/components/`. Preserve unrelated styles, behavior and layout. The examples are optional.
4. For a new project with no requested stack, default to Next.js, TypeScript, Tailwind, shadcn with Base UI, Manrope and GitHub Octicons (`@primer/octicons-react`). Merge the theme into global styles and connect the font to `--font-manrope`.
5. On a finished build, run the full component pass below across the assembled interface. For a targeted fix check the changed component, its variants and adjacent interactions.

## The look

| Thing | Rule |
|---|---|
| Color | Tokens only. Hue appears only in status (success, warning, danger) and in user images or avatars. Charts are grayscale. |
| Layers | `background` → `card` → `raised`. Small tonal steps plus a faint 1px inner outline (`surface`, `glass`). Never a big jump in darkness. |
| Themes | Dark is the default. Light is supported. Check both. |
| Primary action | White pill in dark, near-black pill in light. One per view. |
| Shape | Buttons, tabs, inputs, badges: pill. Cards, menus, dialogs: 14px (`rounded-card`). Use concentric corners for closely nested edges. Subtract the inset from the outer radius (`mono-inset`). Use 10px for independent inner elements. |
| Glass | Subtle. Controls and cards: `glass` (translucent fill + inner outline). Menus, dialogs, toasts: `glass-overlay` (adds blur). Never blur static content, never glow. |
| Depth | Keep static surfaces flat. Use a small, soft shadow for menus and a broader one for dialogs. |
| Reading | Use monochrome text selection and quiet, rounded scrollbar thumbs. Give large headings slightly tighter tracking and balanced wrapping with `mono-title`. |
| Media | Reserve image dimensions, choose a crop for the content and keep a same-size fallback. |
| Type | Manrope via `next/font`, weights 400, 500, 600. Sizes 12, 13, 14 (body), 16, 20, 28. Sentence case. An italic serif is optional for a prominent opening headline or a phrase within it. Keep body text and controls in the primary sans serif. `tabular-nums` for data. |
| Icons | Use the native 16px Octicons outline designs in controls with opaque `currentColor`. Preserve their filled path geometry. See the icon checks in `references/components.md`. An icon must aid recognition, or it goes. |
| Spacing | 4px grid. Card padding 20px, gap between cards 12px, page gutter 24px (16px mobile). Padding is even on all sides. |
| Density | Balanced: 36px controls, 44px table rows. |
| Press | Use `mono-press` on buttons and pill tabs. Scale the entire control uniformly from its center to 0.98 while held, then ease back to 1 on release. No spring, overshoot, translation or layered press effects. |
| Tabs | Use `mono-pill`. Fade the fill in place. Keep content stationary and each capsule at its own natural width. |
| Focus | Use `mono-field` for inputs and dropdown triggers. Share one 1px inset stroke and 150ms ease-out transition across search, text fields and dropdowns. Use `--control-stroke` (dark gray in dark mode, near-black in light). Activate fields on focus and `mono-trigger` only while expanded. Keep keyboard focus distinct. |
| Dropdowns | Use a styled Base UI Select for values or DropdownMenu for actions. Style the popup and every item. Fade with 4px vertical travel only. Keep width and horizontal position steady through dismissal. Never leave a browser-native picker. |
| Errors | Group the message and recovery action with 12px of space. Center them vertically side by side, then stack and left-align when space runs out. |
| Inline expansion | Use `assets/components/disclosure.tsx` or equivalent for expandable rows, accordions and inline details. Animate height, fade and chevron together in both directions. Keep adjacent columns fixed. |
| Rows | Use `mono-row` on list items or body rows. Leave 6px between table rows and 2px between list items. Fade a uniform fill for table tracking and actionable list items. Keep static list items still. Keep all four corners clean, with no partial edge strokes. |
| Input | Match cursors to actions. Give touch its own pressed feedback. Disable activation and hover together. Follow the input guidance in `references/components.md`. |
| Alignment | Center icon, label and badge groups optically. Align numeric columns with tabular digits. |
| Stability | Reserve scroll gutters and loading space, match fallback font metrics and allow long content to wrap. Prevent unintended movement on overlay open and close. |
| Menus and fields | Use the same surface and item treatments for context menus. Adapt native controls and autofill to each theme while keeping platform behavior. |
| Motion | Use the shared `--motion-*` and `--ease-*` tokens in `assets/theme.css`. Keep 150ms color and press transitions. Reverse interrupted transitions from the current frame. Animate both opening and closing of dropdowns, dialogs and collapsible panels. Use a 160ms modal entrance with a simultaneous 160ms backdrop fade. Fade only incoming page content. Use the motion classes in `assets/theme.css` and lifecycle guidance in `references/components.md`. Respect reduced motion. |
| Mobile fields | Keep placeholders at 14px equivalent and editable text at 16px on touch devices. |

## Interaction and content

- Prioritize the main task at each width. Size controls to their content. Reveal secondary choices on demand and keep essentials accessible. Cut copy that repeats the interface.
- Keep pointer, hover and press cues meaningful. Only real actions should look clickable.
- Follow `references/components.md` for outside dismissal, restoring scroll on return, drag feedback and delayed loading indicators. Use these patterns where the feature exists.
- Keep useful content visible on refresh. Reserve skeleton space on first load and delay visual indicators by 200ms without delaying work or input feedback.

## Never

These read as machine-made. Full list with fixes in `references/slop.md`.

- Gradients of any kind, purple or blue accents, glows, blue-tinted grays.
- Cards inside cards. Group with spacing, headings or a divider.
- Centered hero plus three feature boxes. Open on the user's actual data or task.
- Emoji as icons; icons in tinted squares above text.
- Tiny ALL CAPS eyebrow labels, decorative badges and "live" dots.
- Invented proof or filler: fake testimonials, made-up percentages, lorem ipsum, "Seamlessly unlock your potential".
- A stat card for every number, or panels nobody acts on.
- Controls that do nothing, or screens with only the happy path.

## Verify

Before calling a build finished, walk every reachable view in the running app. Inventory its components, including conditional and mobile-only variants, nested controls and portaled surfaces. Track each variant, state tested, result and any blocker. Inspect every instance visually and exercise every distinct implementation and behavior. Verify live styling and motion again after integration.

- Check resting appearance, typography, icon alignment, spacing and theme tokens. Exercise applicable hover, focus, press, disabled, loading, expanded, selected, error and dismissal states. Test pointer, keyboard and touch. Keep static content still.
- With motion enabled, observe transitions in both directions, including rapid reversal. For each animated component check an intermediate frame using playback, animation inspection or sampled computed styles. A static screenshot or CSS declaration cannot prove motion. Check that reduced motion reaches the same end states without travel.
- Check the layouts on both sides of responsive breakpoints. Expand a short and long row, including the last one, and compare column positions throughout. Confirm following rows move smoothly, the chevron turns, closed details take no space and hidden controls cannot receive focus.
### Whole-site interaction stress test

Run this pass on the **assembled site** before handing off a build. Cover every reachable route, shared layout and interactive component, including mobile replacements, nested controls, overlays, and conditional states. Compare the route and component inventory against what was actually exercised. A passing example cannot stand in for another control or view.

1. For each control, record its view, variant, input method, expected result, observed result and pass, fail or untested status. For repeated instances check their bindings and independence, including first and last items. For static components inspect styling, overflow and absence of misleading interaction cues.
2. Exercise every repeatable action with rapid clicks, taps and keyboard input where supported. Try odd and even bursts faster than the transition, held keys, fast reversals and alternating targets. Check intermediate motion and settled state. Toggles should track distinct activations, selection should reflect the last choice, and single-submit actions should commit once. Use mocked effects or isolated test data for consequential actions. Never spam a live endpoint.
3. Chain interactions without waiting for transitions to finish. Switch views while a menu closes, open another overlay during dismissal, change filters during pagination, navigate Back and Forward while loading, and cross a responsive breakpoint while a control is open. Adapt these sequences to the actual components. Include rapid changes across shared state and distinct routes.
4. Exercise slow, failed and out-of-order responses, retry, cancellation, empty results and unmounting during work. Check that old responses and cleanup callbacks cannot overwrite current data, steal focus or clear a newer pending state.
5. After each sequence check visible content, URL and history, focus, accessibility state, scroll position, console errors and request counts against expected behavior. Look for duplicate effects, clipped content, orphaned backdrops, stuck scroll locks and delayed animation replay. Perform another ordinary action to verify recovery.
6. Fix failures, replay the failing sequence and rerun affected flows. Report tested views, component coverage, cross-component sequences and untested cases with reasons. Keep isolated component results separate from full-site results.

### Additional checks

1. For JS, TS and CSS changes, run `node "<skill directory>/scripts/audit.ts" <source paths>` with Node 22.18+ or use the project’s tsx runner. Review findings in scope. A deliberate exception gets `// audit-ignore` with a reason.
2. Use the project’s available type checks, tests and build.
3. Open the screen in a browser and screenshot it in dark and light, at 1440px and 390px. Look at the screenshots: alignment, uneven padding, clipped or wrapping text, weak hierarchy, sideways scroll. Fix and re-shoot.
4. Tab through it: every control reachable, focus visible, overlays close with Escape and return focus.
5. Hold and release controls, switch short and long labels rapidly, focus and blur fields, open each picker with mouse and keyboard, and hover then leave rows. Select an option and separately dismiss by clicking away. Check for a lingering stroke or flash after focus returns. Compare search focus and blur with popup open and close. Check both transition directions, rounded ends, focus contrast and reduced motion.
6. Check that the entire button scales smoothly as one unit on press and release. Force a failure and check recovery spacing with wrapped text at both widths.
7. Inspect panel and popup motion in both directions, including quick reversals. Check the incoming page fade, mobile search placeholder, and all four row corners mid-hover and at rest in both themes.
8. Check icon joins at 100% in both themes on 1x and 2x displays when available. Inspect suspect shapes at high zoom for protruding ends.
9. Check disabled and loading behavior with pointer and keyboard. Tap then scroll on touch. Check context menus near viewport edges and native controls in both themes where applicable.
10. Try long content and 200% zoom. Check for layout shifts during font load, scrollbar changes and overlay dismissal. Confirm loading, empty and error states.
11. Where applicable, check click-through on dismissal, Back after scrolling, drag cancellation, fast and slow requests, broken images and narrow layouts with secondary actions expanded.

In the final report, state the assumptions you made and anything you could not verify.

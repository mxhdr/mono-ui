---
name: mono-ui
description: "Design, build, polish or review web interfaces using restrained monochrome styling, responsive layouts and accessible interactions. Apply across frameworks when the task involves UI or UX."
---

# Mono UI

Start with what someone came to do. Give that task the strongest visual emphasis. Choose the layout around the content. Skip generic hero sections, filler panels and invented claims. Label sample data.

Follow the user's direction first, then the project's established design system, then these defaults. Keep existing tools and conventions. For a new project without a stack preference, use Next.js, TypeScript, Tailwind and shadcn with Base UI.

For implementation, adapt `assets/theme.css` and the relevant examples in `assets/components/`. Read the matching sections of `references/components.md` for component behavior. For critique, use `references/slop.md` and explain the most useful changes. Only edit when requested.

## Visual defaults

- **Palette.** Dark first, with a light theme. Use neutral grays, a near-black base and small tonal steps between surfaces. Reserve color for meaningful status and imagery. Keep charts grayscale.
- **Hierarchy.** Emphasize one primary action where needed. Use white in dark mode and near-black in light mode. Group related content with spacing and headings. Avoid nested cards, gradients, glows and decorative badges.
- **Surfaces.** Use faint 1px inset strokes and subtle translucency. Reserve blur and soft shadows for floating layers. Give dialogs more depth than menus.
- **Shape.** Pill controls and badges, 14px panels and overlays, 10px inner elements. For closely nested curves subtract the inset from the outer radius.
- **Type.** Manrope at 400, 500 and 600. Use 14px body text and a 12, 13, 14, 16, 20, 28px scale. Balance large headings with slightly tighter tracking. An italic serif can emphasize an opening headline or phrase. Use sentence case and tabular digits.
- **Icons.** Prefer native 16px Octicons in controls. Align icons, labels and badges by eye at actual size. Use icons for recognition. Skip emoji icons and tinted icon tiles.
- **Spacing.** Use a 4px grid, 20px panel padding, 12px between panels and 24px outer gutters (16px on mobile). Default to 36px controls, 44px touch targets and 44px rows.
- **Responsive layout.** Size controls to their content. Keep primary actions, active choices and errors visible. Reveal secondary detail on demand. Let long text wrap before controls collide.

## Interaction defaults

- Use the shared motion tokens. Press the whole button to 98% and ease back. Keep hover, press and focus transitions at 150ms. Avoid bounce and overshoot.
- Animate opening and closing from the current position, even during rapid reversals. Keep surrounding content stable. Respect reduced motion.
- Search and open dropdowns share a single inset stroke (`--control-stroke`, #505050 in dark mode). Keep keyboard focus visible. Style the open menu and its items.
- Fade table highlights and actionable list rows evenly with rounded ends. Leave 6px between table rows and 2px between list items. Keep static content visually quiet.
- Give each action clear feedback. Make important information available by touch and keyboard. Preserve focus and scroll position when returning to a task.

## Review the finished UI

For a full build, inspect every reachable view and distinct component variant in the running interface, including responsive alternatives and overlays. For a small change, check the affected components and nearby interactions.

1. Check dark and light themes at desktop and phone widths. Look for clipping, weak hierarchy, misalignment, layout shifts and awkward wrapping. Try long labels and increased zoom.
2. Exercise pointer, keyboard and touch interactions. Check relevant hover, focus, pressed, disabled, loading, empty and error states. Verify dismissal and focus return.
3. Watch transitions in both directions. Stress-test repeatable controls with rapid clicks, taps and key presses. Reverse transitions, switch targets and resize during motion. Use safe test data for consequential actions. Check for jumps, stuck layers or lost focus. Verify reduced motion. Screenshots alone cannot confirm animation.
4. Fix UI issues and repeat the affected checks. Report any untested states. For a quick source review, optionally run `node "<skill directory>/scripts/audit.ts" <source paths>` with Node 22.18+.

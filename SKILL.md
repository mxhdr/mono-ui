---
name: mono-ui
description: "Design, build, polish or review web interfaces using restrained monochrome styling, responsive layouts and accessible interactions. Apply across frameworks when the task involves UI or UX."
---

# Mono UI

## Choose the layout from the brief

- Follow the user's description of what belongs together, what comes first and how people should move through the content. Plain language is enough. Preserve an existing layout when the request is about styling or behavior alone.
- When the brief leaves room, infer the main purpose and reading or interaction order from the content. Choose proportions, density, grouping and navigation to suit it. Ask only when an unanswered question would materially change the design.
- Decide the structure before choosing components. Include a section or control only when it supports the brief. The recipes and previews are optional examples. Avoid invented claims and label sample data.

## Apply the style

Follow the user's direction first, then the project's established design system, then these defaults. Keep existing tools and conventions. For a new project without a stack preference, use Next.js, TypeScript, Tailwind and shadcn with Base UI.

For implementation, adapt `assets/theme.css` and the relevant examples in `assets/components/`. Read the matching sections of `references/components.md` for component behavior. For critique, use `references/slop.md` and explain the most useful changes. Only edit when requested.

## Visual defaults

- **Palette.** Dark first, with a light theme. Use neutral grays, a near-black base and small tonal steps between surfaces. Reserve color for meaningful status and imagery. Keep decorative accents monochrome.
- **Hierarchy.** Use size, space and contrast to emphasize what matters most. If a primary action is warranted, use white in dark mode and near-black in light mode. Avoid nested cards, gradients, glows and decorative badges.
- **Surfaces.** Use faint 1px inset strokes and subtle translucency. Reserve blur and soft shadows for floating layers. Give dialogs more depth than menus.
- **Button boundaries.** Give buttons that resemble labels or static rows a muted 1px inset outline at rest. Leave 8px between stacked buttons. Keep each hover and press effect inside its own outline.
- **Dialog separators.** Put one subtle 1px horizontal divider directly below every dialog header, even when the body is short. Align both ends with the content edges. Add a second divider above a separate action footer.
- **Shape.** Pill controls and badges, 14px panels and overlays, 10px inner elements. For closely nested curves subtract the inset from the outer radius.
- **Type.** Manrope at 400, 500 and 600. Use 14px body text. Start with 12, 13, 14, 16, 20 and 28px and adapt display sizes to the composition. Balance large headings with slightly tighter tracking. An italic serif can emphasize an opening headline or phrase. Use sentence case and tabular digits.
- **Browser tab titles.** When a title needs a separator, use a spaced slash (` / `) or a simple hyphen (` - `). Avoid em dashes.
- **Icons.** Prefer native 16px Octicons in controls. Align icons, labels and badges by eye at actual size. Use icons for recognition. Skip emoji icons and tinted icon tiles.
- **Spacing.** Use a 4px spacing rhythm. Balance padding around the whole group and keep related items close together. Start with 24px outer gutters (16px on mobile) where appropriate. Aim for 36px controls and 44px touch targets.
- **Responsive layout.** Size controls to their content. Preserve the intended hierarchy as space changes. Keep essential content and actions accessible. Let long text wrap before controls collide.

## Interaction defaults

- Use the shared motion tokens. Press the whole button to 98% and ease back. Soften solid primary fills slightly on hover without reversing contrast. Fade glass and ghost button colors over 200ms in both directions. Keep other hover, press and focus transitions at 150ms. Avoid bounce and overshoot.
- Animate opening and closing from the current position, even during rapid reversals. Keep surrounding content stable. Respect reduced motion.
- Fade dialogs and backdrops together in place. Keep the entire dialog intact until invisible. See the dialog recipe in `references/components.md`.
- Keep keyboard focus visible. Keep selected and expanded states clear as hover and focus move elsewhere. Reserve press and pointer cues for real actions.
- Give each action clear feedback. Make important information available by touch and keyboard. Preserve focus and scroll position when returning to a task.

## Review the finished UI

For a full build, inspect every reachable view and distinct component variant in the running interface, including responsive alternatives and overlays. For a small change, check the affected components and nearby interactions.

1. Compare the result with the original request. Does the composition make the intended content or action easy to find? Remove anything included only because an example had it. Check dark and light themes at desktop and phone widths. Look for clipping, weak hierarchy, misalignment, layout shifts and awkward wrapping. Try long labels and increased zoom.
2. Exercise pointer, keyboard and touch interactions. Check relevant hover, focus, pressed, disabled, loading, empty and error states. In each dialog, confirm the header divider is visible and aligned. Verify dismissal and focus return.
3. Watch transitions in both directions. Stress-test repeatable controls with rapid clicks, taps and key presses. Reverse transitions, switch targets and resize during motion. Use safe test data for consequential actions. Check for jumps, stuck layers or lost focus. Verify reduced motion. Screenshots alone cannot confirm animation.
4. Fix UI issues and repeat the affected checks. Report any untested states. For a quick source review, optionally run `node "<skill directory>/scripts/audit.ts" <source paths>` with Node 22.18+.

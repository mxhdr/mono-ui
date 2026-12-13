---
name: mono-ui-react
description: "Use when a project depends on @mxhdr/mono-ui or the user requests the Mono UI React library. Covers setup, component selection, composition and verification."
---

# Mono UI React

Build with the library’s public components. Follow the project’s layout, content and conventions. The showcase demonstrates behavior and does not prescribe page structure.

## Locate the package

Check the app manifest and lockfile for `@mxhdr/mono-ui`. Resolve the installed package, workspace or local file dependency. Read its `index.ts` and the relevant prop types before coding. The installed version is authoritative. A showcase demo alone does not establish an export.

For a new integration, the React 19 and Tailwind 4 source package lives in `assets/` in [mxhdr/mono-ui](https://github.com/mxhdr/mono-ui). The showcase uses a copy called `ui/`. If needed, copy the complete package into the project and install from that relative path with the project package manager, for example `npm install ./ui`. Version 0.1 is private. Avoid registry installation and shadcn CLI commands for this package.

- Import `@mxhdr/mono-ui/theme.css` once at the global entry. It includes Tailwind and base rules. Check existing imports for duplication. Load Manrope through the app. The `dark` class on the root activates dark mode.
- Compile the TypeScript source. In Next.js include `@mxhdr/mono-ui` in `transpilePackages`. Keep event handlers and calls to `buttonVariants` in client components.
- Import from `@mxhdr/mono-ui`. Reuse variants, tokens and the existing motion styles. Keep application data and behavior in the app.

## Compose controls

```tsx
import { Button, Switch, TextField } from "@mxhdr/mono-ui";

export function ProfileFields() {
  return (
    <div className="grid gap-4">
      <TextField name="displayName" label="Display name" />
      <label className="flex items-center gap-2">
        <Switch name="sync" defaultChecked /> Sync automatically
      </label>
      <Button type="submit">Save</Button>
    </div>
  );
}
```

Use this example inside a form with a real submit handler.

- Use `Button` for actions. Use `PillLink` or apply `buttonVariants()` to a link for navigation. Give icon buttons accessible names.
- `TextField` takes a string label. `Checkbox`, `Radio` and `Switch` take native input props. Provide labels and group related radios by name.
- `Tabs` takes an accessible `label` and `items` with stable `value`, `label` and `content`. `Disclosure` takes a label and children.
- Place `Dropdown` inside a matching Base UI Menu or Select root, alongside its trigger. Use `kind="menu"` for actions and `kind="select"` for choices. Supply the corresponding primitive items as children. Scope optional colors through `colors`.
- Use `Table` and `TableRow` with semantic table sections and cells. Use `Panel` for meaningful grouping. Give `Status` descriptive text and a tone of `success`, `warning` or `danger`.

When a component is missing, compose existing primitives or create a local component. Extend the public library only when requested. Keep the original design skill unchanged.

## Check the integration

Run the app’s type check or build. Check affected controls in the browser for keyboard focus, pointer and touch behavior, both themes and narrow layouts. For motion changes, test rapid reversals, press and release, and reduced motion. When working in the showcase, run its motion tests against the rebuilt preview.

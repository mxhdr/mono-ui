# mono-ui

A Codex skill for designing and reviewing monochrome web interfaces.

If you swapped out the logo and the headings, could you tell what the product does?

AI-generated interfaces often look finished before anyone has decided what belongs on the screen. `mono-ui` asks Codex to start with the task, choose a layout around it, and check the result in a browser.

![Monochrome type, icons and control states in dark and light themes](preview.png)

## Questions worth asking about an AI-generated interface

### Why does every screen look the same?

Sometimes the brief already gives you the layout. “Put the image first and keep the caption next to it” is enough. When the arrangement is open, Codex looks at what people need to see, read or do and chooses the structure from there. The examples show how individual pieces look and behave. Their placement is up to the design.

### Where should I look first?

Give every section a border, an icon and a prominent button and they all compete for attention. The skill uses type, spacing and a restrained grayscale palette to show which information belongs together and which action matters most.

### Would the copy still work with real data?

A made-up percentage can make a layout feel complete. A heading and a subtitle can say the same thing twice. The [review checklist](references/slop.md) calls out invented claims, unlabeled sample data and copy that takes up space without helping anyone decide what to do.

### What happens after the first click?

A screenshot can hide a lot. Does the action work? Can someone finish it with a keyboard? If the request fails, is there a clear way to try again? The skill asks Codex to walk through those interactions and check loading, empty and error states.

### Does it hold up outside the preview?

Try a label twice as long as the original. Open a menu near the edge of a narrow screen. Switch themes and check whether you can still see keyboard focus. These are the kinds of checks the skill asks for before calling the work done.

## Install in Codex

Clone the repo into your [personal skills directory](https://learn.chatgpt.com/docs/build-skills).

```sh
git clone https://github.com/mxhdr/mono-ui.git "$HOME/.agents/skills/mono-ui"
```

For a single project, use `.agents/skills/mono-ui` inside that project instead. Pick one location. Start a new Codex session and try a review prompt.

> Use $mono-ui to review this interface. What looks like it came from a template? Which parts get in the way of the main task? Show me the three changes that would help most and explain why.

Codex can also pick the skill from its description. To make it the default for a project, add this line to the project's `AGENTS.md`:

> Use $mono-ui when building, editing or reviewing web interfaces. Follow the project's existing design system and any explicit design requests.

To update a personal installation, run `git -C "$HOME/.agents/skills/mono-ui" pull --ff-only`.

## What's in the repo

[SKILL.md](SKILL.md) is the entry point. The [component notes](references/components.md) cover interaction states and implementation details. The [theme](assets/theme.css) uses Tailwind v4, and the [React components](assets/components) use Base UI. In an existing project, Codex adapts the rules to the tools already there.

There's also a small source check. Run it from your project with Node 22.18+ and replace `src` with the directories you want to check.

```sh
node "$HOME/.agents/skills/mono-ui/scripts/audit.ts" src
```

It can flag a hardcoded color or an empty link. It can't tell whether a person can find the next step. That's why the skill also asks for a browser check.

## React component library

For AI agents, see the [Mono UI React skill](skills/mono-ui-react/SKILL.md). Install the `skills/mono-ui-react` folder in your agent’s skills directory or link the guide from your project instructions. The original `mono-ui` design skill remains available separately.

The [assets folder](assets) is a private React 19 and Tailwind 4 source package. From your app, run `npm install ./path/to/mono-ui/assets`. Use a bundler that handles TypeScript dependencies. In Next.js add `transpilePackages: ["@mxhdr/mono-ui"]`. Import `@mxhdr/mono-ui/theme.css` once in the app entry. It includes Tailwind and global base styles. Add the `dark` class to the root for dark mode and load Manrope in the app.

```tsx
import { Button, Switch, TextField } from "@mxhdr/mono-ui";

export function Preferences() {
  return (
    <form className="grid gap-4">
      <TextField label="Display name" name="displayName" />
      <label className="flex items-center gap-2">
        <Switch name="sync" defaultChecked /> Sync automatically
      </label>
      <Button type="submit">Save</Button>
    </form>
  );
}
```

Version 0.2.0 exports 45 React components, including composition primitives.

| Purpose | Components |
| --- | --- |
| Actions and navigation | Button, PillLink, Breadcrumbs, Pagination, Tabs, Menu |
| Fields and selection | Input, TextField, Textarea, PasswordField, Checkbox, Radio, Switch, Slider, Select, DatePicker, TimePicker |
| Overlays | Dropdown, Dialog, DialogSurface, DialogClose, DialogDescription, Drawer, Tooltip, Popover |
| Content and data | Panel, Separator, Avatar, Media, Table, TableRow, SelectableList, ReorderList, LineChart |
| Feedback | Alert, Toast, Badge, Status, Progress, Spinner, Skeleton, EmptyState |
| Motion and disclosure | Disclosure, Collapse, PageFade |

Follow the [public exports](assets/index.ts) to the prop types. Use `buttonVariants` for links that need button styling. See [press motion](docs/press-motion.md) for how the surface shrinks while labels stay still.

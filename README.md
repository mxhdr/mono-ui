# mono-ui

A Codex skill for building quiet, monochrome interfaces.

I made this because I kept asking for the same fixes. Take out the gradient. Give the rows some room. Style the menu that opens when I click the button. Make the button stop bouncing.

![The same file list in dark and light mode, with a hovered row on the left and an open filter menu on the right](preview.png)

## What changes

Ask for a file browser and the files should be the first thing you see. Search and filtering belong close to the list. A row of storage stats can wait until someone asks for it.

That decision matters more than the shade of gray. The skill asks Codex to figure out what someone came to do before it picks a layout. It also gives Codex a [review checklist](references/slop.md) for the things that tend to sneak back in, like invented stats, repeated headings, nested cards and buttons that go nowhere.

A few details I care about:

- **Color.** Neutral grays, a near-black background and subtle changes in brightness between surfaces. Color carries meaning, like a failed action.
- **Motion.** A button shrinks 2% while held. A dialog fades in with a 6px lift. Reduced motion is respected.
- **Focus.** Search and dropdowns share a thin inset stroke. Closing a menu clears the open state, even when focus returns to the button. Keyboard focus stays visible.
- **Icons.** [Octicons](https://primer.style/octicons/design-guidelines/) have separate drawings for 16px and 24px. The skill uses the small drawing in controls and keeps its original paths. Check line weight and joins at 100% zoom, where people actually use the controls.
- **The awkward cases.** What happens when a name wraps, a search finds nothing, or a request fails? The skill asks Codex to check those states on narrow and wide screens.

## Install in Codex

Clone the repo into your [personal skills directory](https://learn.chatgpt.com/docs/build-skills).

```sh
git clone https://github.com/mxhdr/mono-ui.git "$HOME/.agents/skills/mono-ui"
```

For a single project, use `.agents/skills/mono-ui` inside that project instead. Pick one location. Start a new Codex session and try a prompt like this:

> Use $mono-ui to build a file picker. I need to search by name, filter by type and select several files with the keyboard.

Codex can also pick the skill from its description. To make it the default for a project, add this line to the project's `AGENTS.md`:

> Use $mono-ui when building, editing or reviewing web interfaces. Follow the project's existing design system and any explicit design requests.

To update a personal installation, run `git -C "$HOME/.agents/skills/mono-ui" pull --ff-only`.

## What's in the repo

[SKILL.md](SKILL.md) is the entry point. The [component notes](references/components.md) cover interaction states and implementation details. The [theme](assets/theme.css) uses Tailwind v4, and the [React examples](assets/components) assume a Next.js project with shadcn and Base UI. In an existing project, Codex adapts the rules to the tools already there.

There's also a small source check. Run it from your project with Node 22.18+ and replace `src` with the directories you want to check.

```sh
node "$HOME/.agents/skills/mono-ui/scripts/audit.ts" src
```

It can flag a hardcoded color or an empty link. It can't tell whether the menu feels right when you close it. That's why the skill also asks for a browser check.

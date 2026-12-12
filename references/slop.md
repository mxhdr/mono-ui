# AI slop checklist

Run through this when reviewing a screen. The audit script catches only the mechanical ones.

## Visual
| Tell | Do instead |
|---|---|
| Purple or blue gradient, gradient text | Flat token colors |
| Glows, neon edges, grid or blob backgrounds | Plain background |
| Glass on everything, heavy blur | Faint fill and outline; blur only on overlays |
| Same big radius and shadow everywhere | Pill controls, 14px containers, shadow only on overlays |
| Borders around every block and sub-block | Space and headings first |
| Cards inside cards | Dividers inside one card |
| Colored stripe down a card edge | A `Status` line if something needs attention |
| Faint gray text | `muted-foreground` is the floor |
| Uneven padding, near-miss alignment | 4px grid, shared edges |

## Layout
| Tell | Do instead |
|---|---|
| Hero, three feature boxes, call to action | Lead with the task or data |
| Everything centered | Left-align; center only empty states and dialogs |
| Four identical stat cards by reflex | The 1 or 2 numbers that matter, larger |
| Tip boxes, AI insight banners, "quick actions" filler | Remove |
| Every section equal weight | One clear primary area |

## Decoration
| Tell | Do instead |
|---|---|
| Emoji icons, sparkle icon for "AI" | Octicons where it helps, otherwise text |
| Icon in a tinted square | No icon |
| ALL CAPS eyebrow above headings | Delete it |
| "New" or "Beta" pills, pulsing dots | Only for real, actionable status |
| Monospace for style | Only code, IDs, things people copy |
| The same word gets italicized in every heading | Use an italic serif selectively when it gives a headline natural emphasis |

## Content
| Tell | Do instead |
|---|---|
| "Seamless", "unlock", "supercharge", "elevate" | Say what happens |
| Jane Doe, Acme, 10,000+ users, invented quotes | Real data, or clearly labeled sample data |
| Heading restated by its subtitle | Cut one |
| Em-dash-heavy marketing rhythm | Short plain sentences |

## Behavior
| Tell | Do instead |
|---|---|
| Static elements that look clickable | Keep interaction cues on real actions |
| Every control stretched or stacked on mobile | Keep the main action visible and disclose secondary options |
| Spinner flashes on a quick response | Delay only the loading indicator |
| Dead buttons and `href="#"` | Wire it or remove it |
| Happy path only | Loading, empty, error, long content |
| `div` with `onClick` | `button` or `Link` |
| Focus ring removed | Keep `:focus-visible` |
| `transition-all`, fade-in on every block | Name the properties; show content at once |
| Fixed widths that break on phones | Check 390px |
| Color as the only signal | Add an icon or word |
| Tiny touch targets | 44px on touch |

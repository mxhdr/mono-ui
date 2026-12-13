# Press motion

Scale the painted surface to 98% on press. Keep the clickable element, its text, icons and focus ring stationary.

## Why labels moved

A [CSS transform changes the coordinate system for descendants](https://www.w3.org/TR/css-transforms-1/). With a centered scale of 0.98, a glyph 140 CSS pixels from the center travels 2.8 pixels. A centered label can still appear to shift as its width changes. Moving the transform origin can anchor one edge but the other edge still moves.

[Chrome describes how it rasterizes scaled content](https://developer.chrome.com/blog/re-rastering-composite). Rasterization can affect sharpness. Layer promotion cannot correct the displacement above. [MDN recommends limiting will-change](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/will-change), so we avoid applying it to every control.

## Implementation

Following [Josh Comeau’s pseudo-element technique](https://www.joshwcomeau.com/snippets/html/scale-with-pseudoelements/), the shared press class isolates the surface behind the content. The pseudo-element ignores pointer events. Set the fill and inset line through `--press-bg` and `--press-shadow`. Keep the transition on the resting rule so release and interrupted presses animate from the current state. Respect reduced motion. See [web.dev’s animation guide](https://web.dev/articles/animations-guide) for the rendering tradeoffs.

## Regression check

In Chrome, compare a text Range’s bounding rectangle at rest, while pressed and after release. Verify the surface still shrinks. Check a centered button and a wide row with a leading label.

| Label | Previous horizontal movement | New horizontal movement |
| --- | ---: | ---: |
| Primary button | 0.69 CSS px | 0 CSS px |
| Selectable row | 2.8 CSS px | 0 CSS px |

With the new styles the labels retained their positions and dimensions at device scale factors 1, 1.25 and 2. These measurements cover geometry in Chrome. They do not measure font antialiasing across browsers.

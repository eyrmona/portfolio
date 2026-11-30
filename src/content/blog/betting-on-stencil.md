---
title: Why I'm betting on Stencil in the AI Age
date: 2026-11-30
side: engineering
summary: How a 2023 bet on web components set my design system up for AI agents, design tokens, and server-driven UI.
tags: Stencil, Web Components, AI, Design Systems
---

In 2023, I recommended building an enterprise design system on Stencil, and almost nobody in the room liked the idea. Three years later, AI agents write a growing share of the UI code that touches design systems, and that decision looks better every month.

As a junior developer, I was taught to avoid adding new dependencies whenever possible, and to carefully consider which dependency to add when it was unavoidable, as every dependency always adds a maintenance burden and possible security or scaling issues down the road.

So when I had to decide how to build and deliver an enterprise design system across several different tech stacks, I spent a lot of time researching options and trying to forecast where development was headed, so the design system could adapt.

At the end of that research and experimentation, I came to the conclusion that Stencil JS was the obvious choice.

For those of you unfamiliar with Stencil, it is a compiler, originally built by the Ionic team, that turns components written in TypeScript and JSX into standards-based web components. Because the output is native custom elements, the same components run in React, Angular, Vue, or plain HTML, and Stencil can also generate framework-specific wrappers so each team consumes the library in a way that feels native to its stack.

When I first presented my architectural decision in 2023, it was controversial, and teams and engineering leaders pushed back. They worried about how well web components would work with React and about the cost of adoption.

These were valid concerns, and over time my team was able to educate teams, customize our Stencil output targets to fit each product’s needs, and provide migration documentation to ease the pain of adoption.

But as 2026 started and AI agents moved into everyday development, I became even more convinced that Stencil was the best tool for delivering a design system.

## Stencil for AI

When I made the original call, I was mostly thinking about people. Different product teams, different frameworks, and one design system that had to serve all of them. What I did not fully anticipate was how quickly a new kind of consumer would show up. Today a growing share of the UI code that touches a design system is written, or at least drafted, by AI agents. That changes what a component library needs to be good at, and almost every one of those changes plays to Stencil's strengths.

### Agents speak HTML

Large language models have seen far more HTML than any framework syntax. A web component is just an HTML element with a custom tag name, so an agent working in a React app, an Angular app, a quick prototype, or a server-rendered template can use the same component in the same way. There is no framework-specific import pattern to guess at and no version-specific API to remember. Teams are spinning up prototypes and internal tools faster than ever, often in whatever stack the agent defaults to, and a design system that only works in one framework becomes a bottleneck. A design system built on web components goes wherever the code goes.

### The component contract is generated, not written

The biggest problem with AI and design systems is hallucination. An agent that does not know your components will invent props, guess at event names, or quietly rebuild a button from scratch. The fix is giving the agent accurate, structured context, and this is where Stencil has a real advantage.

I saw this firsthand when my team was building two AI tools for our design system at the same time, a chatbot that could answer questions about the system and a CLI that scaffolded prototyping environments for Claude Code. Both depended on an MCP server that knew our components and their properties. When we started wiring it up, we found that Stencil worked hand in hand with the MCP server. The documentation it generated on every build gave us a manifest of every component and property, ready to serve. Stencil had already done half the work.

Because Stencil is a compiler, it already knows everything about each component. Props, events, methods, slots, CSS parts, and CSS custom properties are all declared through decorators and JSDoc comments, and Stencil can emit that information at build time as a docs JSON file or as a standard Custom Elements Manifest. That manifest is exactly the kind of file the growing set of web component MCP servers read to give agents an accurate picture of a library. In practice, the documentation an agent relies on is regenerated from the source code on every build, so it cannot drift out of date the way a hand-maintained docs site can.

Here is what that looks like in practice. A prop and an event are declared once, with a comment, inside the component.

```tsx
@Component({ tag: 'ds-button', shadow: true })
export class DsButton {
  /** Visual style of the button. */
  @Prop() variant: 'primary' | 'secondary' | 'ghost' = 'primary';

  /** Fired when the button is activated. */
  @Event() dsClick: EventEmitter<void>;

  render() {
    return <button part="button"><slot /></button>;
  }
}
```

From that source, Stencil emits an entry like this one in the Custom Elements Manifest (trimmed for readability). This is the file an MCP server hands to an agent.

```json
{
  "kind": "field",
  "name": "variant",
  "attribute": "variant",
  "description": "Visual style of the button.",
  "type": { "text": "'primary' | 'secondary' | 'ghost'" },
  "default": "'primary'"
}
```

### Opinionated structure makes AI contributions reviewable

Agents increasingly help build design systems, not only consume them, and here Stencil's opinions become an advantage. Every Stencil component follows the same shape, with the same decorators, the same lifecycle methods, and the same TSX rendering. When an agent writes a new component or extends an existing one, the output looks like the rest of the library, which makes it far easier for a person to review. More flexible libraries allow more ways to solve the same problem, and with AI in the loop, more ways usually means more inconsistency to catch in code review.

### Encapsulation protects the brand

Generated application code tends to reach for whatever CSS selector gets the job done. Shadow DOM draws a firm boundary around each component, so an agent cannot accidentally restyle the internals of a date picker three layers deep. Theming happens only through what you intentionally expose, which is design tokens surfaced as CSS custom properties and CSS parts. For multi-brand systems this matters even more, because the brand rules live in the tokens, and the tokens become the only way to change the look.

### Accessibility travels with the component

Accessibility is one of the first things to slip when UI is generated quickly. When keyboard handling, focus management, and ARIA patterns are built into the components themselves, every screen an agent assembles from them inherits that work. The agent does not need to remember how a combobox should behave. It only needs to use the right element, and an accurate manifest makes that much more likely.

### The same contract can drive server-driven UI

That generated manifest has a second use I find exciting. In a server-driven UI approach, the server sends a JSON description of a screen and the client renders it. Stencil's build output already describes every component's tag name, props, allowed values, events, and slots, so it can be transformed into a JSON Schema for those payloads. The server, the client, and any agent composing layouts all validate against one definition that is regenerated from the component source on every build.

Web components make the client side unusually simple. A custom element is created from a string, so a small renderer can read a tag name from the JSON, create the element, set its props, and place children into slots, with no framework-specific registry mapping names to components. The same renderer works in every web stack, and Stencil's lazy loading means a page only downloads the components a payload actually uses. Pair the schema with an AI model's structured output, and the agent can only produce screens made of real components with valid props. Stencil does not solve everything here. Native mobile clients still need their own renderers, and callbacks have to become named actions in the payload. But it supplies the hardest part, a reliable, machine-readable catalog of what the design system can build.

The core of a client renderer can be this small.

```js
function render(node) {
  const el = document.createElement(node.type);
  Object.assign(el, node.props);
  for (const child of node.children ?? []) {
    const childEl = render(child);
    if (child.slot) childEl.slot = child.slot;
    el.append(childEl);
  }
  return el;
}
```

## Revisiting the original concerns

The concerns raised in 2023 were fair, and some have aged better than others. React integration was the big one, and it has improved considerably. React 19 added full support for custom elements, so properties and events now work without special handling, and Stencil's React output target still provides typed wrappers for teams that want them. Adoption cost has not disappeared, but the migration guides, customized output targets, and team education we invested in early have paid off. That investment carries over into the AI era, because the components an agent is told to use are the same components teams are already adopting.

The other question I hear most is why not Lit. Lit is an excellent library. It is lighter, closer to the platform, and gives developers more freedom in how they write components. For one team building a handful of components, that freedom is an advantage. For an enterprise design system serving many teams, and now many agents, I value what Stencil does by default. It generates framework wrappers and documentation output as part of the build, and it gives every component the same structure. Lit can reach similar places with extra tooling, but with Stencil that work is already done.

## Back to dependencies

I started with the lesson I learned as a junior developer, and I still believe it. Every dependency is a bet. What makes Stencil a bet I am comfortable with is where the weight lives. Stencil does its heaviest work at build time, and what ships to products is a small runtime and native custom elements that the browser understands on its own. If the tooling around us keeps changing as fast as it has over the past year, I would rather the design system rest on web standards than on any single framework's roadmap or any single AI tool's preferences.

That is why I'm betting on Stencil. It produces components that both people and agents can understand, built on standards that will outlast whatever tool comes next.

If you are running a design system today, I would love to hear how your agents find out which components exist. Is it a manifest and an MCP server, or mostly hope?

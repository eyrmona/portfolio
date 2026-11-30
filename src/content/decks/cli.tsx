import type { Slide } from '../../components/deck/Deck'
import {
  Split, Stack, Lead, Text, Sub, Dashes, Facts, Stats, Cells, Panel, Gallery, Term, EndLinks,
} from '../../components/deck/parts'
import { T } from '../../components/deck/termColors'
import LiveTerminal from '../../components/deck/live/LiveTerminal'
import ScreenFlow from '../../components/deck/live/ScreenFlow'

import codeProducts from '../../assets/decks/cli/code-products.webp'
import codeRepo from '../../assets/decks/cli/code-repo.webp'
import scaffoldHome from '../../assets/decks/cli/scaffold/home.webp'

export const cliCover = scaffoldHome

export function cliSlides(onNavigate: (path: string) => void): Slide[] {
  return [
    {
      id: 'cover',
      kind: 'cover',
      label: 'Case study · Intapp · 2026',
      title: 'create-intapp-app',
      body: (
        <Stack gap="lg">
          <Lead>CLI scaffolding and AI-ready infrastructure for Intapp product design.</Lead>
          <Facts
            items={[
              { label: 'My role', value: 'Lead engineer' },
              { label: 'Team', value: 'Two engineers' },
              { label: 'Built', value: 'March – June 2026, v1.0 → v2.0' },
            ]}
          />
        </Stack>
      ),
    },
    {
      id: 'scope',
      label: 'The scope',
      title: 'My role on the project',
      body: (
        <Stack gap="lg">
          <Facts
            items={[
              { label: 'Team', value: 'Two contributors: me and one other engineer' },
              { label: 'My role', value: 'Lead engineer' },
              { label: 'Duties', value: 'CLI construction: flow and interview design. Template architecture across 4 frameworks. AI-context enforcement.' },
            ]}
          />
          <Cells
            items={[
              { n: 'Mar 2026', title: 'Pre-1.0 groundwork', text: 'Core scaffold, the shared template plan, token replacement.' },
              { n: 'May 2026', title: 'v1.0 – v1.6', text: 'Guided interview flow, prototype starter templates, trusted-channel AI priming.' },
              { n: 'Jun 2026', title: 'v1.7 – v2.0', text: 'Pattern library, provenance tracking, three-way-merge upgrades.' },
            ]}
          />
        </Stack>
      ),
    },
    {
      id: 'case',
      label: 'The case',
      title: 'One correct starting point',
      body: (
        <Split>
          <Stack>
            <Lead>To give every Intapp designer, product manager and AI agent a single, correctly configured starting point for prototypes and feature designs.</Lead>
            <Text>Modeled on create-react-app and create-next-app, but built for Intapp’s own infrastructure: the Uniform Design System, internal Artifactory registries and Azure DevOps.</Text>
          </Stack>
          <Panel live caption="create-intapp-app, start to finish.">
            <LiveTerminal />
          </Panel>
        </Split>
      ),
    },
    {
      id: 'problem',
      label: 'The problem',
      title: 'Prototypes that didn’t match the product',
      body: (
        <Stack gap="lg">
          <Lead>Designers and PMs reached for general-purpose AI prototyping tools. They were fast, but blind to Intapp’s design system.</Lead>
          <Cells
            items={[
              { title: 'Figma Make', text: 'Generated screens with no concept of IDS components, tokens or naming.', blocked: true },
              { title: 'Claude Design', text: 'Fast, polished mockups, built entirely outside the codebase and component library.', blocked: true },
              { title: 'Lovable', text: 'Shipped working apps that looked plausible but used none of Uniform’s components.', blocked: true },
            ]}
          />
          <Dashes
            items={[
              <><strong>Off-brand UI:</strong> invented components, with spacing, color and type that drifted from Uniform tokens.</>,
              <><strong>Nothing engineering could take as-is:</strong> every prototype had to be rebuilt in code.</>,
              <><strong>No shared vocabulary</strong> between what design approved and what the codebase could ship.</>,
            ]}
          />
        </Stack>
      ),
    },
    {
      id: 'research',
      label: 'The research',
      title: 'Interview. Map. Decide.',
      body: (
        <Split>
          <Text>I interviewed designers and PMs first, about how they actually reached for a prototype. Their answers became a user flow and a decision tree before a line of the CLI was written.</Text>
          <Stack gap="sm">
            <Sub>Interview themes</Sub>
            <Dashes
              items={[
                <>Designers defaulted to Figma Make or Lovable: fast iteration, but no access to the design system or its context.</>,
                <>PMs wanted to test an idea without waiting on an engineering ticket.</>,
                <>Engineers had no connection to generated code and recreated every design from scratch.</>,
                <>A lot of effort, and tokens, went into prompting toward a usable starting point.</>,
              ]}
            />
          </Stack>
        </Split>
      ),
    },
    {
      id: 'part-1',
      kind: 'part',
      label: 'Part 1 · v1.0 – 2.0',
      title: 'Scaffolding and setup',
      body: <Lead>The CLI flow, the four templates, and role-based recommendations.</Lead>,
    },
    {
      id: 'how-it-works',
      label: 'How it works',
      title: 'Three phases, one scaffold',
      body: (
        <Stack gap="lg">
          <Lead>A guided interview replaces template-picker paralysis with a specific, reasoned recommendation.</Lead>
          <Cells
            items={[
              { n: '01', title: 'Team and project', text: 'Solo or team, then a project name. If the project already exists in Azure, setup flags it and asks for a new name.' },
              { n: '02', title: 'What you’re building', text: 'Prototype or app, then which product (or Standalone). That resolves to a recommended framework, which you can always override.' },
              { n: '03', title: 'Finishing touches', text: 'For apps: a layout template, optional Vitest and, for a product repo, which Azure DevOps project it lives in.' },
            ]}
          />
        </Stack>
      ),
    },
    {
      id: 'workshop',
      label: 'The workshop',
      title: 'Tested with the room before it shipped',
      body: (
        <Stack gap="lg">
          <Lead>Before the flow was final, I walked the product design team through the CLI live in a workshop. Their feedback changed what it asks.</Lead>
          <Cells
            cols={2}
            items={[
              {
                n: 'Before · initial design',
                title: '“What best describes your role?”',
                meta: 'Designer / UX · Product Manager · Engineer · Other / Exploring',
                text: 'Cut after the workshop.',
                blocked: true,
              },
              {
                n: 'After · from workshop feedback',
                title: '“Will anyone else be working in this repo with you?”',
                meta: 'Individual · Team',
                text: <>Question 1 in <code>src/interview.js</code> today.</>,
              },
            ]}
          />
        </Stack>
      ),
    },
    {
      id: 'decision-tree',
      label: 'The decision tree',
      title: 'What the CLI actually asks',
      body: (
        <Stack gap="lg">
          <Lead>The core recommendation logic from <code>src/interview.js</code>: build type and product resolve to a default framework, which you can always override.</Lead>
          <div className="sl-tree" role="group" aria-label="Decision tree">
            <p className="sl-tree-root">What are you building?</p>
            <div className="sl-tree-branches">
              <div className="sl-tree-branch">
                <p className="sl-tree-pick">Prototype</p>
                <p className="sl-tree-leaf"><strong>Vanilla JS</strong> is recommended for prototypes, whatever the product.</p>
              </div>
              <div className="sl-tree-branch">
                <p className="sl-tree-pick">App</p>
                <ul className="sl-tree-leaves">
                  <li><span>Billstream · Compliance · Termsheet</span><strong>Vanilla JS</strong></li>
                  <li><span>Time · DealCloud · Standalone · Other</span><strong>React 18</strong></li>
                  <li><span>Celeste</span><strong>Next.js (App Router)</strong></li>
                </ul>
              </div>
            </div>
          </div>
          <Text>Also asked, not pictured: solo or team, project name, layout template, Vitest and, for product apps, the Azure DevOps project.</Text>
        </Stack>
      ),
    },
    {
      id: 'templates',
      label: 'The templates',
      title: 'One CLI, four correct starting points',
      body: (
        <Split weight="media">
          <Lead>Every template ships with the design system, linting, pipeline creation, and AI context and skills.</Lead>
          <Gallery
            label="Template code"
            shots={[
              { src: codeProducts, alt: 'Code: product choices and the framework recommended for each', caption: 'Product choices and each one’s recommended framework.' },
              { src: codeRepo, alt: 'Code: resolving where a product app’s repo is created', caption: 'Resolving where a product app’s repo is created.' },
            ]}
          />
        </Split>
      ),
    },
    {
      id: 'scaffold',
      label: 'The scaffold',
      title: 'Every project starts from the same home base',
      body: (
        <Split weight="media">
          <Text>Every scaffolded project ships with a landing page: quick links into dashboard templates, the pattern library, a blank canvas, and a space where each person keeps their own designs.</Text>
          <Panel live flush caption="A scaffolded project, clicked through.">
            <ScreenFlow />
          </Panel>
        </Split>
      ),
    },
    {
      id: 'part-2',
      kind: 'part',
      label: 'Part 2 · v1.5 – 2.0',
      title: 'Architecture and AI tooling',
      body: <Lead>Enforcement, upgrades, and making the system legible to agents.</Lead>,
    },
    {
      id: 'enforcement',
      label: 'Design-system enforcement',
      title: 'Four layers so agents can’t invent UDS components',
      body: (
        <Split>
          <Dashes
            items={[
              <><strong>Priming:</strong> <code>CLAUDE.md</code> and <code>.cursor/rules/ids.mdc</code> tell agents never to invent styles, components or icons.</>,
              <><strong>PreToolUse hook:</strong> loads the installed <code>@uds/*</code> manifests live, scans every write and edit, and blocks violations with structured fixes.</>,
              <><strong>Lint backstop:</strong> a custom ESLint plugin and Stylelint rules catch what the hook misses: raw interactive elements, invalid icon names, hardcoded hex or px.</>,
              <><strong>Component-options skill:</strong> vague requests scaffold variants for review. Specific requests build directly.</>,
            ]}
          />
          <Term
            label="A UDS violation is blocked and the agent corrects itself"
            lines={[
              T.cmd('claude edit Button.jsx'),
              T.err(T.b('UDS violation blocked')),
              '  Raw <button> element detected.',
              <>  Use {T.acc('<UdsButton variant="primary">')}.</>,
              T.dim('  no-raw-interactive-elements'),
              T.dim('  override: // ids-allow: <reason>'),
              '',
              T.dim('→ Agent self-corrects and retries'),
              T.ok('UdsButton applied'),
            ]}
          />
        </Split>
      ),
    },
    {
      id: 'upgrades',
      label: 'Keeping projects current',
      title: 'Updates that never overwrite someone’s work',
      body: (
        <Split>
          <Dashes
            items={[
              <><strong>Managed vs. owned:</strong> each template’s <code>shared.manifest.json</code> declares which files upgrades refresh and which are always left alone.</>,
              <><strong>Provenance and three-way merge:</strong> <code>patterns.lock.json</code> tracks source, version and a copy-time baseline, so updates merge into edited work.</>,
              <><strong>Opt-in restructuring:</strong> <code>upgrade --adopt</code> installs the newer nav harness into pre-2.0 prototypes without rewriting a customized entry file.</>,
              <><strong>Dry runs:</strong> every upgrade path supports <code>--dry-run</code> to preview changes first.</>,
            ]}
          />
          <Term
            label="An upgrade merges three patterns with no conflicts"
            lines={[
              T.cmd('npx @ids/create-intapp-app upgrade'),
              T.dim('Comparing pristine → working copy'),
              <>  base:   {T.acc('v1.9 pattern baseline')}</>,
              <>  ours:   {T.acc('v2.0 pattern (updated)')}</>,
              <>  theirs: {T.acc('your edited copy')}</>,
              '',
              T.del("- import { Nav } from './old-nav'"),
              T.add("+ import { Nav } from './nav-shell'"),
              '',
              T.ok('3 patterns merged, 0 conflicts'),
            ]}
          />
        </Split>
      ),
    },
    {
      id: 'legible',
      label: '2026 · Making the system legible to AI',
      title: 'Not just documented for people',
      body: (
        <Split>
          <Stack>
            <Text>AI coding tools started generating UI with no knowledge of the system. The scaffold now primes every session before the first line of code is written.</Text>
            <Dashes
              items={[
                <>A trusted-channel steering doc (<code>CLAUDE.md</code>) carries behavioral guidance. The SessionStart hook emits facts only, so hardened agents never mistake project state for an injected instruction.</>,
                <>A <strong>manage-patterns</strong> skill lets the agent adopt hand-built screens as nav pages, register reusable patterns and review upstream updates, always confirming before it writes.</>,
              ]}
            />
          </Stack>
          <Term
            label="Scaffolding writes AI context files and wires the guard hook"
            lines={[
              T.cmd('npx @uds/create-intapp-app'),
              T.ok('CLAUDE.md written'),
              T.ok('.github/copilot-instructions.md written'),
              T.ok('.cursor/rules/ids.mdc written'),
              T.ok('PreToolUse UDS guard hook wired'),
              '',
              T.dim('SessionStart → facts only:'),
              '  repo wired? pipeline registered?',
              '  git-email / Azure-CLI status',
              T.dim('→ see CLAUDE.md for how to act'),
            ]}
          />
        </Split>
      ),
    },
    {
      id: 'handoff',
      label: 'The handoff skill',
      title: 'Closing the loop, back to engineering',
      body: (
        <Split>
          <Stack>
            <Text>Turns a designer’s real, on-system prototype into a structured plan inside the engineer’s own repo, with no manual re-implementation.</Text>
            <Dashes
              items={[
                <><strong>No clone needed:</strong> fetches the prototype from Azure DevOps with the engineer’s existing <code>az login</code>, then scans the product repo for what’s already there.</>,
                <><strong>Writes <code>HANDOFF_PLAN.md</code>:</strong> acceptance criteria from Jira, components already in the product, components to add, new tokens, and non-UDS code flagged for review.</>,
                <><strong>Same framework</strong> → a structured diff. Vanilla → React or Next.js → a mechanical translation, since both come from the same components.</>,
              ]}
            />
          </Stack>
          <Term
            label="The handoff skill writes a plan into the product repo"
            lines={[
              T.cmd('/handoff DES-1540'),
              <>Fetching prototype via az … {T.ok('done')}</>,
              <>Scanning product repo … {T.ok('done')}</>,
              '',
              T.b('HANDOFF_PLAN.md'),
              <>  Already in product: {T.acc('UdsButton, UdsModal')}</>,
              <>  To add: {T.acc('UdsTable, UdsTextArea')}</>,
              <>  New token: {T.acc('--color-data-positive-default')}</>,
              <>  Needs review: {T.dim('src/App.css:42 — non-UDS')}</>,
              '',
              T.ok('Plan written to product repo'),
            ]}
          />
        </Split>
      ),
    },
    {
      id: 'impact',
      label: 'Impact',
      title: 'Where create-intapp-app landed',
      body: (
        <Stack gap="lg">
          <Stats
            items={[
              { value: '5', label: 'product teams building with it' },
              { value: '10', label: 'product designers shipping features through it' },
              { value: '4 → 1', label: 'setup paths unified into one CLI' },
            ]}
          />
          <Dashes
            items={[
              <>Features reach engineering faster, with less friction in the handoff.</>,
              <>Fewer questions about design intent once work reaches engineering.</>,
              <>11 tagged releases, v1.0 → v2.0, in 3 months (March – June 2026).</>,
            ]}
          />
        </Stack>
      ),
    },
    {
      id: 'next',
      label: 'Iteration and next steps',
      title: 'Where to take the CLI beyond v2',
      body: (
        <Dashes
          items={[
            <>Refine the handoff skill, and run workshops on it with product managers, designers, engineers and leadership.</>,
            <>Expand the template and pattern offerings for each product.</>,
            <>Encourage cross-functional contributions to the CLI.</>,
            <>An agent orchestration and documentation layer that shows at a glance which agents, skills and hooks exist, and what each one does.</>,
          ]}
        />
      ),
    },
    {
      id: 'end',
      kind: 'end',
      label: 'Thanks for reading',
      title: 'Keep going',
      body: (
        <EndLinks
          onNavigate={onNavigate}
          links={[
            { label: 'Uniform', text: 'The design system the CLI is built on.', path: '/case-study/intapp' },
            { label: 'All case studies', text: 'Back to the full list.', path: '/#case-study' },
            { label: 'Say hello', text: 'aimee.maroney@gmail.com', path: 'mailto:aimee.maroney@gmail.com', external: true },
          ]}
        />
      ),
    },
  ]
}

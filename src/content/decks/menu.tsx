import type { Slide } from '../../components/deck/Deck'
import { Split, Stack, Lead, Text, Sub, Dashes, Facts, Panel, EndLinks } from '../../components/deck/parts'
import { MenuDemo, PropertiesPlayground, ConfigsPlayground } from '../../components/deck/live/UdsMenu'

/* Demo data (people, tenants) is illustrative; Billstream content mirrors its Figma file. */

const COVER = `<uds-overflow-menu orientation="left" label="More actions">
  <uds-menu-item>Edit</uds-menu-item>
  <uds-menu-item>Duplicate</uds-menu-item>
  <uds-menu-item>Share</uds-menu-item>
  <uds-menu-item type="destructive">Delete</uds-menu-item>
</uds-overflow-menu>`

const BASIC = `<uds-overflow-menu orientation="left" label="More actions for Acme Corp v. Smith">
  <uds-menu-item>Edit</uds-menu-item>
  <uds-menu-item>Duplicate</uds-menu-item>
  <uds-menu-item>Share</uds-menu-item>
  <uds-menu-item>Move to folder</uds-menu-item>
  <uds-menu-item type="destructive">Delete</uds-menu-item>
</uds-overflow-menu>`

const STATES = `<uds-menu selectable label="Item states">
  <uds-menu-item>Default</uds-menu-item>
  <uds-menu-item>Hover me</uds-menu-item>
  <uds-menu-item selected>Selected</uds-menu-item>
  <uds-menu-item type="disabled">Disabled</uds-menu-item>
  <uds-menu-item type="destructive">Destructive</uds-menu-item>
</uds-menu>`

const TIME = `<uds-menu header="User profile" label="User profile">
  <uds-menu-item icon="user-single" eyebrow="Viewing as" opens="time-users" reflect="label">Maya Chen</uds-menu-item>
  <uds-menu-item icon="layers" eyebrow="Tenant" opens="time-tenants" reflect="label">Northwind Legal</uds-menu-item>
  <uds-menu-item icon="time-clock-circle" eyebrow="Language" opens="time-lang" reflect="label">English (US)</uds-menu-item>
  <uds-menu-divider></uds-menu-divider>
  <uds-menu-item toggle checked value="reminders">Email reminders</uds-menu-item>
  <uds-menu-item toggle value="weekends">Show weekends</uds-menu-item>
  <uds-menu-panel id="time-users" title="Back" label="View as" selectable searchable scroll-after="4">
    <uds-menu-item selected description="maya.chen@northwind.example">Maya Chen</uds-menu-item>
    <uds-menu-item description="joe.smith@northwind.example">Joe Smith</uds-menu-item>
    <uds-menu-item description="priya.raman@northwind.example">Priya Raman</uds-menu-item>
    <uds-menu-item description="dan.patel@northwind.example">Daniel Patel</uds-menu-item>
    <uds-menu-item description="sofia.lopez@northwind.example">Sofia Lopez</uds-menu-item>
    <uds-menu-item description="ken.ito@northwind.example">Ken Ito</uds-menu-item>
  </uds-menu-panel>
  <uds-menu-panel id="time-tenants" title="Back" label="Tenant" selectable searchable scroll-after="4">
    <uds-menu-item selected description="Production">Northwind Legal</uds-menu-item>
    <uds-menu-item description="Production">Contoso Partners</uds-menu-item>
    <uds-menu-item description="Sandbox">Northwind Legal (UAT)</uds-menu-item>
    <uds-menu-item description="Production">Fabrikam LLP</uds-menu-item>
    <uds-menu-item description="Sandbox">Fabrikam LLP (Training)</uds-menu-item>
  </uds-menu-panel>
  <uds-menu-panel id="time-lang" title="Back" label="Language" selectable>
    <uds-menu-item selected>English (US)</uds-menu-item>
    <uds-menu-item>English (UK)</uds-menu-item>
    <uds-menu-item>Français</uds-menu-item>
    <uds-menu-item>Deutsch</uds-menu-item>
    <uds-menu-item>Español</uds-menu-item>
  </uds-menu-panel>
</uds-menu>`

const BILLSTREAM = `<uds-menu header="User Profile" label="User profile">
  <uds-menu-item icon="user-single" description="hanapark@bstco1.onmicrosoft.com" opens="bs-users" reflect="item">Hana Park</uds-menu-item>
  <uds-menu-divider></uds-menu-divider>
  <uds-menu-item static icon="multiple-users" description="Administrator | Biller | Reviewer">User Roles</uds-menu-item>
  <uds-menu-divider></uds-menu-divider>
  <uds-menu-item static icon="time-clock-circle" description="Finance | Calgary">Timekeeper Details</uds-menu-item>
  <uds-menu-divider></uds-menu-divider>
  <uds-menu-item static icon="layers" description="1.2511.8.0">Version 2511</uds-menu-item>
  <uds-menu-panel id="bs-users" title="Back" label="Switch user" selectable searchable scroll-after="5">
    <uds-menu-item description="joesmaith@bstco1.onmicrosoft.com">Joe Smith</uds-menu-item>
    <uds-menu-item description="mzimmmerman@bstco1.onmicrosoft.com">Maggie Zimmerman</uds-menu-item>
    <uds-menu-item selected description="hanapark@bstco1.onmicrosoft.com">Hana Park</uds-menu-item>
    <uds-menu-item description="dan.patel@bstco1.onmicrosoft.com">Daniel Patel</uds-menu-item>
    <uds-menu-item description="jkavalchuck@bstco1.onmicrosoft.com">Janice Kavalchuck</uds-menu-item>
    <uds-menu-item description="r.okafor@bstco1.onmicrosoft.com">Ruth Okafor</uds-menu-item>
  </uds-menu-panel>
</uds-menu>`

const KEYBOARD = `<uds-overflow-menu orientation="left" label="User profile">
  <uds-menu-item icon="user-single" eyebrow="Viewing as" opens="kb-users" reflect="label">Maya Chen</uds-menu-item>
  <uds-menu-item icon="time-clock-circle" eyebrow="Language" opens="kb-lang" reflect="label">English (US)</uds-menu-item>
  <uds-menu-divider></uds-menu-divider>
  <uds-menu-item toggle checked value="reminders">Email reminders</uds-menu-item>
  <uds-menu-panel id="kb-users" title="Back" label="View as" selectable searchable scroll-after="4">
    <uds-menu-item selected description="maya.chen@northwind.example">Maya Chen</uds-menu-item>
    <uds-menu-item description="joe.smith@northwind.example">Joe Smith</uds-menu-item>
    <uds-menu-item description="priya.raman@northwind.example">Priya Raman</uds-menu-item>
    <uds-menu-item description="dan.patel@northwind.example">Daniel Patel</uds-menu-item>
    <uds-menu-item description="sofia.lopez@northwind.example">Sofia Lopez</uds-menu-item>
  </uds-menu-panel>
  <uds-menu-panel id="kb-lang" title="Back" label="Language" selectable>
    <uds-menu-item selected>English (US)</uds-menu-item>
    <uds-menu-item>Français</uds-menu-item>
    <uds-menu-item>Deutsch</uds-menu-item>
  </uds-menu-panel>
</uds-overflow-menu>`

const EVENTS = `<uds-menu header="Display" label="Display settings">
  <uds-menu-item value="open-profile" right-icon="none">Open profile</uds-menu-item>
  <uds-menu-item value="switch-tenant" right-icon="none">Switch tenant</uds-menu-item>
  <uds-menu-item toggle checked value="compact-rows">Compact rows</uds-menu-item>
  <uds-menu-item value="sign-out" type="destructive" right-icon="none">Sign out</uds-menu-item>
</uds-menu>`

const keys = (...k: string[]) => k.map((x, i) => <kbd key={i}>{x}</kbd>)

const PROPERTIES: { name: string; text: string; time: boolean; billstream: boolean }[] = [
  { name: 'Header', text: 'Title row at the top of the menu', time: true, billstream: true },
  { name: 'Nested, sliding lists', text: 'Rows that slide into a sub-list in the same panel', time: true, billstream: true },
  { name: 'Search', text: 'Filter long lists of users or tenants', time: true, billstream: true },
  { name: 'Eyebrow / description', text: 'Extra line of text above or below the label', time: true, billstream: true },
  { name: 'Toggle rows', text: 'On/off settings that apply immediately', time: true, billstream: false },
  { name: 'Size, states, colors, trigger', text: 'Same as the basic menu', time: true, billstream: true },
]

const mark = (yes: boolean) => (yes
  ? <><span aria-hidden="true">✓</span><span className="sr-only">Yes</span></>
  : <><span aria-hidden="true">—</span><span className="sr-only">Not needed</span></>)

export function menuSlides(onNavigate: (path: string) => void): Slide[] {
  return [
    {
      id: 'cover',
      kind: 'cover',
      label: 'Case study · Uniform Design System · 2026',
      title: 'Menu',
      body: (
        <Split>
          <Stack gap="lg">
            <Lead>Expanding a basic component into one menu for every product.</Lead>
            <Facts cols={1} items={[{ label: 'My role', value: 'Senior Design Engineer, Uniform Design System' }]} />
          </Stack>
          <Panel live caption={<>Try it: click ⋮, or {keys('Tab', '↓', 'Enter')}</>}>
            <MenuDemo html={COVER} />
          </Panel>
        </Split>
      ),
    },
    {
      id: 'basic',
      label: 'The component',
      title: 'Where it started: the basic menu',
      body: (
        <Split>
          <Stack gap="lg">
            <Stack gap="sm">
              <Sub>What it was</Sub>
              <Text>A compact list of actions for a single record, opened from a ⋮ trigger. It was fine for basic choices in data grid rows, card footers and panel headers.</Text>
            </Stack>
            <Stack gap="sm">
              <Sub>How it behaves</Sub>
              <Text>Opens on click, <em>Enter</em>, <em>Space</em> or <em>↓</em>. Arrow keys move between items. It closes when you pick an item, press <em>Esc</em> or click outside.</Text>
            </Stack>
          </Stack>
          <Panel live caption="Overflow menu · Tertiary · Orientation left">
            <MenuDemo html={BASIC} initial="Choose an action to see it here." hint={<>Click ⋮ · {keys('↑', '↓')} move · {keys('Enter')} choose · {keys('Esc')} close</>} />
          </Panel>
        </Split>
      ),
    },
    {
      id: 'anatomy',
      label: 'Anatomy',
      title: 'One list item, five states',
      body: (
        <Split>
          <Stack>
            <Text>A single-line label with a trailing icon, 32px high, inside a 220px rounded surface with a medium shadow.</Text>
            <Dashes
              items={[
                <><strong>Default</strong> and <strong>Hover</strong>: white surface, blue on hover</>,
                <><strong>Selected</strong>: light blue surface with a semibold label</>,
                <><strong>Disabled</strong>: shown but can’t be chosen, and skipped by the keyboard</>,
                <><strong>Destructive</strong>: red label and red hover, for delete-type actions</>,
              ]}
            />
          </Stack>
          <Panel live caption="Menu · always open · selectable">
            <MenuDemo html={STATES} hint={<>Hover, click, or {keys('Tab')} in and use {keys('↑', '↓')}</>} />
          </Panel>
        </Split>
      ),
    },
    {
      id: 'need',
      label: 'The need',
      title: 'One product needed a lot more',
      body: (
        <Split>
          <Stack>
            <Text>Time’s user profile had to let people switch tenants, view the app as another user, change language and manage profile settings, all from one menu.</Text>
            <Dashes
              items={[
                <>A <strong>header</strong>, and <strong>nested lists</strong> that slide back and forth in the same panel</>,
                <><strong>Eyebrow</strong> descriptions, and <strong>toggles</strong> for on/off settings</>,
                <><strong>Search</strong> for long lists of tenants and users</>,
              ]}
            />
            <Text>It still shared the same <strong>size, states, colors and trigger</strong> as the basic menu.</Text>
          </Stack>
          <Panel live caption="Time · User profile">
            <MenuDemo html={TIME} initial="Open a row to slide into its list." />
          </Panel>
        </Split>
      ),
    },
    {
      id: 'tension',
      label: 'The tension',
      title: 'Expand the component, or is it too bespoke?',
      body: (
        <Split>
          <Stack>
            <Text>Expanding a core component for one product’s user profile risks bloating it with one-off features. The concern was fair: was this a pattern, or just Time’s menu?</Text>
            <Stack gap="sm">
              <Sub>Then a second product</Sub>
              <Text>Around the same time, Billstream needed the same kind of user menu: a header, a user row that slides into a searchable “switch user” list, and information rows with descriptions.</Text>
            </Stack>
            <Text><strong>Two products with the same need made it a pattern.</strong> That was the case for expanding the menu.</Text>
          </Stack>
          <Panel live caption="Billstream · User profile">
            <MenuDemo html={BILLSTREAM} initial="Open “Hana Park” to switch user." />
          </Panel>
        </Split>
      ),
    },
    {
      id: 'problem',
      label: 'The problem',
      title: 'Every slightly different menu became a new one',
      body: (
        <Split>
          <Stack>
            <Text>Researching Time’s and Billstream’s needs meant looking at how menus were really used across our products.</Text>
            <Text>That’s where the bigger problem surfaced: teams were <strong>coding or designing a new menu</strong> any time they needed something a little more custom.</Text>
            <Text>Two user profiles weren’t the whole story. The menu needed <strong>much more flexibility</strong> to allow for custom patterns.</Text>
          </Stack>
          <figure className="sl-flow">
            <blockquote>“A little more custom” meant a whole new menu.</blockquote>
            <ol aria-label="How a custom need played out">
              <li>A team needs a slightly different menu</li>
              <li>The basic menu can’t flex to fit</li>
              <li>A new menu is designed and coded</li>
            </ol>
          </figure>
        </Split>
      ),
    },
    {
      id: 'case',
      label: 'Making the case',
      title: 'Same patterns, shared properties',
      body: (
        <Split>
          <Dashes
            items={[
              <><strong>Compared the two menus</strong>: what they had in common and the navigation patterns they shared</>,
              <><strong>Mapped the properties</strong> each one needed onto a single component</>,
              <><strong>Tested the component</strong> with design system designers and product designers</>,
              <><strong>Collected feedback</strong> on how the component was used in Figma</>,
            ]}
          />
          <figure className="sl-table-wrap">
            <table className="sl-table">
              <caption className="sr-only">Menu properties needed by Time and Billstream</caption>
              <thead>
                <tr><th scope="col">Property</th><th scope="col">Time</th><th scope="col">Billstream</th></tr>
              </thead>
              <tbody>
                {PROPERTIES.map(p => (
                  <tr key={p.name}>
                    <th scope="row">{p.name}<span>{p.text}</span></th>
                    <td data-yes={p.time || undefined}>{mark(p.time)}</td>
                    <td data-yes={p.billstream || undefined}>{mark(p.billstream)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <figcaption>5 of 6 properties shared, so this was a pattern, not one product’s menu.</figcaption>
          </figure>
        </Split>
      ),
    },
    {
      id: 'build',
      label: 'The build',
      title: 'Extend the item, then add slots',
      body: (
        <Split weight="media">
          <Stack>
            <Text>With engineering, we decided to build it by first extending the <strong>menu item</strong> sub-component.</Text>
            <Dashes
              items={[
                <><strong>Menu item</strong>: a right icon as a boolean property, or a slot for a toggle</>,
                <><strong>Menu container</strong>: slots for a search bar or other custom content</>,
                <><strong>Header and footer</strong>: turned on by booleans, with slots for headings, buttons or other content</>,
              ]}
            />
          </Stack>
          <Panel live caption="Turn properties on and off; the menu updates live.">
            <PropertiesPlayground />
          </Panel>
        </Split>
      ),
    },
    {
      id: 'accessibility',
      label: 'Accessibility',
      title: 'Every path works from the keyboard',
      body: (
        <Split>
          <Stack>
            <Text>Nesting, search and toggles add new ways to move through a menu. I worked with designers and engineers so keyboard navigation made sense and stayed accessible at every level.</Text>
            <Dashes
              items={[
                <><strong>Arrow keys</strong> move through items using a shared keyboard navigation manager. Focus wraps by default, and there’s a tab-only mode</>,
                <><strong>→</strong> or <strong>Enter</strong> slides into a nested list, and <strong>←</strong> or <strong>Esc</strong> slides back to the row that opened it</>,
                <><strong>Toggles</strong> are <code>menuitemcheckbox</code> rows and never close the menu</>,
                <>Focus returns to the trigger only after <strong>keyboard</strong> activation, never after a mouse click</>,
              ]}
            />
          </Stack>
          <Panel live caption="Try it with only the keyboard.">
            <MenuDemo html={KEYBOARD} feedback="keys" initial="Tab to the ⋮ button, then ↓" />
          </Panel>
        </Split>
      ),
    },
    {
      id: 'contribution',
      label: 'Contribution',
      title: 'Office hours with product engineers',
      body: (
        <Split>
          <Stack>
            <Text>During development I ran office hours with the product engineers. I demoed the component, learned which click events they would pass into the menu, and gathered their feedback.</Text>
            <Stack gap="sm">
              <Sub>What shaped the API</Sub>
              <Dashes
                items={[
                  <>One <code>udsClick</code> event with the item’s value, label and state</>,
                  <>A separate <code>udsToggleChange</code> event, so toggles don’t need extra wiring</>,
                ]}
              />
            </Stack>
          </Stack>
          <Panel live caption="The events engineers receive.">
            <MenuDemo html={EVENTS} feedback="events" />
          </Panel>
        </Split>
      ),
    },
    {
      id: 'impact',
      label: 'Impact',
      title: 'One menu instead of many',
      body: (
        <Split>
          <Stack>
            <Text>Teams had been building a new menu component every time they needed a slightly different configuration. Now they only need this one.</Text>
            <Dashes
              items={[
                <>Product teams <strong>retired their custom menu components</strong></>,
                <>The same component serves the <strong>simplest</strong> row actions and the <strong>most complex</strong> user profile</>,
                <>Designers and teams build their own menu patterns while staying aligned with <strong>UX principles, accessibility and visual design</strong></>,
              ]}
            />
          </Stack>
          <Panel live caption="Same component, any configuration.">
            <ConfigsPlayground />
          </Panel>
        </Split>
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
            { label: 'Uniform', text: 'The design system this menu belongs to.', path: '/case-study/intapp' },
            { label: 'All case studies', text: 'Back to the full list.', path: '/#case-study' },
            { label: 'Say hello', text: 'aimee.maroney@gmail.com', path: 'mailto:aimee.maroney@gmail.com', external: true },
          ]}
        />
      ),
    },
  ]
}

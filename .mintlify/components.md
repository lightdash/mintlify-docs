# Components and styling

Which component does which job on this site, and what a page is allowed to choose. Mintlify's full component surface and prop lists are in [`component-reference.md`](component-reference.md); page placement is [`ia-rules.md`](ia-rules.md).

**Pick a component by the job it does for the reader, never by how it looks.** Appearance is decided once, here. A page never reaches for a colour, a custom callout, or a class to make something stand out — it reaches for the component whose meaning matches, and the styling follows. If no component's meaning matches, the content is prose.

**Components are punctuation, not paragraphs.** Every one of them interrupts the reading line. A page that is mostly components has no argument, just fragments — the reader skims the boxes and misses the sentence that connected them.

## Callouts

**Prose is the default.** Use a callout only when the reader needs to notice a prerequisite, avoid a specific consequence, or take a useful detour from the main task. Definitions, instructions, examples, defaults, permissions, and ordinary limitations belong in the section that explains them.

Choose whether the content needs a box before choosing its variant. Being useful or important is not enough: the main text should already be useful and important.

| Component | Job | Test |
| --- | --- | --- |
| `<Note>` | A short, surprising exception beside the main explanation | Does this prevent a likely misunderstanding that the surrounding prose cannot address clearly? |
| `<Tip>` | An optional shortcut or alternative | Can the reader finish the task without it, and does it offer a concrete improvement? |
| `<Info>` | An availability gate | Does a plan, deployment, feature flag, permission, or version determine whether the page or section applies? |
| `<Warning>` | A specific risk and how to avoid it | Does ignoring this cause incorrect results, exposed data, lost work, or a failed operation? |
| `<Check>` | A verification result inside a procedure | Has the reader completed an action, and does this tell them how to confirm it worked? |
| `<Danger>` | Permanent destruction with no undo | Does the next action irreversibly delete data, content, or an account? |

Use the least urgent variant that accurately describes the consequence. A recommendation is not a warning; an example of poor practice is not danger; the next step is not a success check. Describe normal results in prose unless a separate verification checkpoint helps the reader.

**Put gates before the content they qualify.** A page-wide `<Info>` sits before the opening prose, after any imports and badge row. A section with different enablement requirements can have its own gate under its heading and badges; do not repeat the page-wide gate. Routine role requirements for a step belong in that step or a prerequisites list. Availability instructions that appear on more than one page use a `snippets/` transclusion, not a retyped sentence (ia-rules principle 5).

**Keep boxes short and exceptional.** One point, usually one or two sentences. Keep procedures, reference lists, code examples, and media outside the box. Never put a heading inside a callout: content that needs a heading is a section.

Never put two callouts back to back, including boxes rendered by snippets. Combine related risks, or move ordinary explanation into prose. Put a warning immediately before the risky action; otherwise orient the reader before an aside. Availability gates are the exception because eligibility comes first.

Review a page with more than three callouts for overuse; on a long reference page, review each section separately. This is an editorial trigger, not a quota: keep independent security and data-loss warnings where readers need them. If every subsection has a box, check whether those boxes are actually the main explanation. Advice in a guide usually belongs in its main text.

When removing a box, preserve its instructions, caveats, links, and placement beside the relevant action. Delete content only when it repeats the surrounding explanation or no longer describes supported behavior.

**`<Callout>`** — the custom-icon, custom-colour variant — is not a general escape hatch. It is reserved for the small set of site-level editorial moments listed under [Colour](#colour). Everything else uses a typed callout above.

## Lifecycle and availability

Maturity describes stability; availability describes access. A feature can be Beta and Enterprise-only. [Feature badges reference](../support/feature-badges.mdx) owns their definitions.

**Maturity lives in badges and nav tags.** A non-GA page declares `tag: "Experimental"` or `tag: "Beta"` and renders the matching shared badge before its opening prose. A non-GA section renders its badge after the heading without tagging the whole page. Deprecated features use `Deprecated` in the same places; deprecation is separate from maturity.

**GA is the unmarked default.** It gets no badge, no `tag`, and no sentence saying so — marking the normal case just teaches readers to ignore the marks that matter.

| Kind | Labels |
| --- | --- |
| Maturity | `Experimental`, `Beta` |
| Deprecation | `Deprecated` |
| Plan access | `Pro`, `Enterprise`, `Add-on` |
| Deployment | `Cloud-only`, `Self-hosted` |

**Use `FeatureBadge`; do not retype its markup.** `snippets/feature-badge.jsx` owns the native badge's colour, icon, size, accessible link label, and definition anchor. `styles.css` removes link underlines only for `.feature-badge-link` and keeps a visible keyboard focus outline. The component works in badge rows, prose, and table cells.

```mdx
import { FeatureBadge } from '/snippets/feature-badge.jsx';

<div className="feature-badges">
  <FeatureBadge label="Beta" />
  <FeatureBadge label="Enterprise" />
</div>

<Info>
  Contact Lightdash support to enable the feature for your organization.
</Info>
```

The in-page badge links directly to its definition. Nav tags identify maturity while navigating to the feature page; they are plain strings inside the existing navigation control, not separate links. For an area root rendered as a group, set the matching group `tag` in `docs.json` too.

**Lifecycle marks describe Lightdash features.** A third party's beta or preview status — an Azure preview service, a Cloud Run feature — is a fact about that vendor and stays prose. Badging the page would tell readers a Lightdash feature is Beta when it isn't.

**Badges carry shared meaning; callouts carry specific requirements.** Do not add a maturity-only callout, a repeated explanation of Beta or Experimental, or a separate "What Beta means" link. Keep an `<Info>` for requirements the badge cannot express: requesting a feature flag, setting an environment variable, configuring a provider, or requiring a particular version. Place the badge row before that callout, with both before the content they qualify.

**Access badges state verified eligibility.** Use `Pro` on the badge and `Cloud Pro` in prose. Show both `Pro` and `Enterprise` when both plans include a feature; use `Enterprise` alone for features that require that tier. Enterprise includes everything in Pro. `Add-on` marks a separate purchase, and the nearby prose names it. Use `Cloud-only` when self-hosted deployments cannot use the feature. Do not infer availability from maturity or guess which plans include a feature. Use `Self-hosted` at the opening of self-hosting instructions, including pages in the self-host area, instead of audience callouts or bespoke notices. It identifies the instructions' audience, not a feature's exclusion from Cloud.

Before changing an access badge, follow [Verify feature availability](feature-availability.md). [Lightdash pricing](https://www.lightdash.com/pricing) is the source of truth for plans and add-ons; a license check does not establish a Cloud plan or add-on entitlement. Apply gates to the feature or section they actually restrict; do not copy a page-wide gate to a nested feature that has the same requirements. An unbadged feature makes no promise about plan access.

**The colour carries the axis, the icon carries the value.** Availability is blue throughout, so a reader learns that blue means "who can reach this" and reads the icon for which condition. Lifecycle spends its colours on urgency instead: orange for the earliest stage, purple for the settled-but-moving one, grey for the one on its way out.

**Keep headings free of badges.** Put the shared badge immediately below the heading so the table of contents and heading anchor use the feature name. Preserve an existing explicit anchor when moving a badge out of a shipped heading.

**Reserved, and unused today.** Doc type would be the third axis if it is ever shown, in green so it cannot be mistaken for either of the others: Guide `map-check`, Tutorial `list-numbers`. Do not use them until the sidebar shows doc-type pills again.

Import the component directly into each page that uses it. Shared availability snippets with feature-specific instructions remain separate from the badge row.

## Frontmatter descriptions

**One sentence, at most 100 characters.** The description is the search snippet *and* the subtitle on every card that lists the page, and the card is the tighter constraint — past that it wraps into a block that crowds the cards beside it.

Say what the page gives the reader, not what the feature is. No trailing period, no "This page explains", no second sentence carrying a caveat — a caveat belongs on the page.

```yaml
description: "Every option for defining and configuring dimensions in YAML"   # 62
description: "Rolling windows calculate metrics like rolling averages using the current row combined with N previous rows. This can be useful for smoothing out noise."   # 160, and two sentences
```

## Media

**Every content image, video, diagram, and iframe is wrapped in `<Frame>`.** Frames constrain content to the column, so an unwrapped iframe overflows the layout, and an unwrapped image sits flush against the prose with no separation. Decorative icons inside controls use the shared SVG assets described under Icons.

```mdx
<Frame caption="The chart config panel, with the Y-axis section open">
  <img src="/images/explore/configure-charts/y-axis-panel.png" alt="Chart config panel showing Y-axis options" />
</Frame>
```

- **Paths are root-relative** — `/images/…`, never `../images/…`. Relative paths don't resolve on the built site.
- **`alt` describes what's in the image**, for readers who can't see it. Not the filename, not empty.
- **`caption` when the image needs naming** — when the surrounding prose doesn't already say what the reader is looking at, or when the image is far enough from its sentence to lose the connection. A caption that repeats the sentence above it is noise; skip it.
- **Videos are iframes in a Frame**, sized `width="100%" height="420"`. The `<Video>` component doesn't exist; `<video>` is for files we host, which we don't.

## Alternatives: code groups, tabs, and accordions

Three ways to show more than one path. They are not interchangeable.

| The alternatives are… | Use | Why |
| --- | --- | --- |
| Only code — same task, different language, version, or tool | `<CodeGroup>` | Titles come from the fence (```` ```yaml dbt v1.10+ and Fusion ````), and it's the lighter control |
| Mixed — prose, steps, images alongside the code | `<Tabs>` | Only tabs hold arbitrary content |
| Detail most readers will skip | `<Accordion>` | Not an alternative at all — it's a thing you're hiding |

**Labels are a site-wide contract.** Mintlify syncs tabs and code groups across a page by exact label match, so a reader who picks their dbt version once should keep it everywhere on the page. The canonical sets:

| Axis | Labels, verbatim |
| --- | --- |
| dbt version | `dbt v1.10+ and Fusion` · `dbt v1.9 and earlier` |
| Config surface | `Lightdash YAML` · `dbt YAML` |
| Install method | `npm` · `Homebrew` · `Docker` · `Docker Compose` |
| Deployment | `Lightdash Cloud` · `Self-hosted` |

A near-miss (`dbt v1.10+` where the rest of the site says `dbt v1.10+ and Fusion`) silently breaks syncing. Match the string exactly or add the new one here.

**Accordions hide the side quest, never the path.** A step a reader must take to succeed is never behind a click. Troubleshooting cases, per-warehouse setup detail, and optional deep dives are exactly what accordions are for. Two or more siblings go in an `<AccordionGroup>` so they read as one set rather than a stack of loose boxes.

## Tables

**A table fits the page or it isn't a table.** Sideways scrolling hides columns behind an edge the reader has to discover, and the first thing to vanish is the row label that made the rest mean anything.

**Four content columns is the ceiling for a table of prose.** Past that, cells wrap into narrow ribbons and the table scrolls on a laptop. When a fifth column wants in, one of these is true:

- **It's redundant.** A trailing "Learn more" column of links usually repeats the first column — link the first column's label instead and delete the column.
- **It's a second table.** The columns split cleanly into two topics that share a key.
- **It's a list.** The rows have little in common; each is a heading with prose under it.

**Two kinds of table earn their width**, because in both the columns are the content rather than a layout accident:

- **Glyph matrices.** Cells are single `check`/`x` glyphs, so a cell is one character wide and eight columns still scan.
- **Reference tables.** A `doc-type: reference` page exists to be exhaustive; a lookup that genuinely has six axes is the form working, not a page that failed to edit itself. Cutting columns there would cost the reader the comparison they came for.

Neither is licence to sprawl — a Reference page whose *prose* table drifted wide is still a page that needs editing. What the exemption buys is the comparison a lookup is for.

**A table has no lead-in.** No sentence introduces it, and the paragraph before it never ends in a colon. The heading and the column headers say what the table is; context a reader needs to read the cells goes in the section's opening prose.

**A wide table pins its first column, always.** Both exemptions come with the same cost: wrap the table so the row label survives the scroll, because the label is what makes every other cell mean anything.

```mdx
<div className="sticky-first-col">

| Permission | Viewer | Editor | Developer | Admin |
| --- | --- | --- | --- | --- |
| View charts | <Icon icon="check" /> | <Icon icon="check" /> | <Icon icon="check" /> | <Icon icon="check" /> |

</div>
```

Blank lines around the table are required — without them Mintlify renders the pipes as literal text.

**Gridlines are for tables a reader has to track across.** Small tables keep the theme's open look. A long, dense table — a permission matrix with dozens of rows and a pinned first column — adds `table-gridlines` to the wrapper, which draws a faint line under every row and between every column so a cell stays tied to its row label and column header. Markdown tables take no props, so the wrapper class is the switch; it works alongside the pin or on its own.

```mdx
<div className="sticky-first-col table-gridlines">
```

### Sizing

A Markdown table takes no props, so a wrapper `<div>` picks the layout. Choose it by what the table holds.

| The table has | Wrapper | What it does |
| --- | --- | --- |
| A few columns of similar length | None | The theme's layout: the table fills the page and every column is at least 150px |
| Short key columns beside one or two long ones | `table-fit` | Every column fits the page. Columns shrink to their content, the first column stays on one line, and long cells wrap |
| More columns than fit the page | `sticky-first-col` | The table keeps its natural width and scrolls sideways with the first column pinned. A column wraps once it reaches half the page width |

`table-fit` scrolls like `sticky-first-col` on a narrow screen, so a `table-fit` table of five or more columns carries both classes. `table-gridlines` combines with either.

```mdx
<div className="sticky-first-col table-fit table-gridlines">
```

| Property | Default | Use it when |
| --- | --- | --- |
| `--table-col-max` | Half the page width, never under `14rem` | A scrolling table's prose column wraps into too many lines, or a table of long values should wrap sooner |
| `--table-first-col` | `260px` to `320px`, sized to the labels | The pinned labels are much shorter or longer than that. This sets one fixed width, and longer labels wrap |

These two custom properties go on the wrapper, and only when a table's content needs them.

```mdx
<div className="sticky-first-col" style={{ '--table-first-col': '12rem' }}>
```

Put the long column last in a `table-fit` table, so the short columns a reader scans sit beside the row label.

## Procedures

`<Steps>` is for an ordered sequence where each step is an action the reader takes and the order is load-bearing. A list of options, a list of concepts, or a set of independent settings is a list — numbering it implies a sequence that doesn't exist.

One `<Steps>` per procedure. Don't nest them, don't wrap a whole page in one, and don't restart numbering mid-page — if a page has three procedures, it has three headings.

## Cards

Area landing pages list their children through `directory: "card"` in `docs.json`, never by hand (ia-rules principle 12). A hand-built card grid on a landing page duplicates the auto-rendered one and goes stale the first time a page is added.

That leaves one job for `<Card>`: a small set of deliberate cross-area jumps, where the destination is in a different part of the product and the prose has a reason to send the reader there. Wrap two or more in `<Columns cols={2}>`. `<CardGroup>` is the older spelling of `<Columns>`; write `<Columns>`.

## Icons

The library is Tabler, set once in `docs.json` (`icons.library`). Use [Tabler's names](https://tabler.io/icons) exactly — an unrecognised name renders nothing, silently. `iconType` is Font Awesome-only and does nothing here; leave it off.

Reusable SVG assets live in `images/icons/`, named for the product or glyph they depict. Use `/images/icons/<name>.svg` in a native component's `icon` prop or an image for a colored brand mark. In custom controls, monochrome marks use the `.svg-icon` CSS mask with `--svg-icon: url("/images/icons/<name>.svg")` and optional `--svg-icon-size`, so they inherit `currentColor`. Decorative icons have `aria-hidden="true"` and images also have `alt=""`; the control supplies its accessible label. Athena, ClickHouse, and DuckDB assets include a dark backing for contrast across themes.

Tabler is the library because its chart set is the one that covers this product: `chart-treemap`, `chart-sankey`, `chart-funnel`, and `chart-area-line` all exist, and the chart-type gallery is the most icon-dense surface on the site.

**Only top-level areas carry icons.** All twelve do, in `docs.json`; no nested group does, and no page does, outside the carve-outs below. Icons are all-or-none per level (navigation rule 5) — a lone icon on one subsection reads as a rendering fault rather than a distinction, and the sidebar stops being scannable the moment the pattern is mixed. A page or nested group that feels like it deserves one is asking to be a top-level area instead, which is an IA question (ia-rules principle 12), not an icon question.

**Carve-outs are listed here or they don't exist.** There are two:

| Carve-out | Why |
| --- | --- |
| `explore/chart-types/*` | The gallery *is* the icon — a reader picks a chart by shape, and the card grid is how the area is navigated |
| `integrations/live-sources/*` | A reader looks for a tool by its logo, the way the **Add a live source** dialog shows it. Each integration uses its logo from `images/icons/`, copied from the product, and **Set up and manage** uses `settings` |

Inside a carve-out the rule is all, not some: every page in it carries an icon, because a half-iconed card grid reads as broken. Icons there live in page frontmatter (`icon: "chart-sankey"`), which drives both the sidebar row and the card on the parent's landing page.

| Area | Icon |
| --- | --- |
| Get started | `rocket` |
| Explore | `telescope` |
| Semantic layer | `stack-2` |
| Workflow | `git-branch` |
| Agents | `robot` |
| Data apps | `cube-spark` |
| Embed | `image-in-picture` |
| Integrations | `plug` |
| Workspace admin | `shield-cog` |
| Personal settings | `user-cog` |
| Self-host | `server-bolt` |
| Support | `lifebuoy` |

Chart types name the chart, not a generic graph: `chart-bar`, `chart-line`, `chart-area`, `chart-area-line` (mixed), `chart-scatter`, `chart-pie`, `chart-funnel`, `chart-treemap`, `chart-sankey`, `table`, `gauge`, `number-123` (big value), `world` (map).

**In prose, an icon means a value in a table** — a support matrix or comparison cell — and nothing else. `check` for yes, `x` for no; use both or neither, so the column reads as a pair. The boxed `square-check` shape reads as a checkbox, which implies something the reader can tick; a matrix cell is a statement, not a control.

```mdx
| Capability | Viewer | Editor |
| --- | --- | --- |
| View charts | <Icon icon="check" /> | <Icon icon="check" /> |
| Edit charts | <Icon icon="x" className="matrix-no" /> | <Icon icon="check" /> |
```

The `check` is unstyled and takes the page's emphasis colour. The `x` carries `matrix-no`, which recedes it, so what a role *can* do holds the weight — readers scan these tables for capabilities, not for gaps. The colour lives in `styles.css` and is set per theme; a single hex on the component would render brighter than the check in dark mode and invert the hierarchy.

**Field tables on live source pages** mark each field the way Explore does. The icon shows the field's type (`letter-case`, `hash`, `calendar`, `clock-hour-4`, `toggle-left`), and `field-dimension` or `field-metric` colours it blue or orange, from `styles.css`. A metric's icon shows how it combines (`sum`, `hash`, `fingerprint`, `math-avg`, `math-max`, `math-min`, `math-function`), so the tables have no Type column. Field names aren't bold. A `<p className="explore-caption">` under a table says which fields come from the account, in small muted text from `styles.css`.

Red and green are the obvious alternative and the wrong one: red reads as an error, and a role simply not having a permission is the design working, not a fault.

Decorative icons in running text are noise. An icon in a heading, beside a link, or celebrating a successful install adds nothing a reader needs.

## Colour

**An agent writing a page never picks a colour.** Typed callouts, badges, and cards carry theirs; that is the whole point of choosing them by meaning. Hex values appear in exactly two places on this site, and both are listed below.

The tokens, from the Lightdash palette:

| Token | Hex | Stands for |
| --- | --- | --- |
| Brand | `#5E4CFF` | Lightdash itself; the settled, GA, primary state |
| Accent | `#9D8DFF` | Secondary emphasis |
| Muted | `#9990C4` | Neutral, de-emphasised |
| Series purple | `#5C52D6` | Data series 1 |
| Series lilac | `#D9B3FF` | Data series 2; the in-progress state |
| Series mint | `#83E2B7` | Data series 3; the early, exploratory state |
| Ink | `#ECE9FF` | Light tint background |
| Glass | `#0B0B0D` | Near-black fill and text on light surfaces |

**Mermaid diagrams** are the first place hexes appear. Colour carries meaning or it's left off — a flowchart whose nodes are coloured for variety is harder to read than one that's plain. Lifecycle diagrams read Experimental → `Series mint`, Beta → `Series lilac`, GA → `Brand`; sequences read left-to-right from `Series mint` through `Series lilac` to `Brand`. Node text on Brand is white, on everything else `Glass`.

**Custom `<Callout>`s** are the second, with one sanctioned use:

| Moment | Form |
| --- | --- |
| Point an agent at machine-readable docs | `<Callout icon="message-chatbot" color="#9990C4">` |

Audience orientation belongs in the opening prose; use `<Info>` only when it gates availability. Other content follows the typed-callout tests above.

Site-wide colour — brand primary, dark mode, backgrounds — lives in `docs.json` `colors` and `styles.css`. Changing it is a design decision, not a docs change.

## Checking your work

`aube run audit:components` reports every mechanical rule on this page — unframed media, relative image paths, missing alt text, unknown or misplaced icons, stacked callouts, code-only tabs, sync-label drift, tables that scroll, and pages whose maturity statement and frontmatter `tag` disagree. It summarises by rule and by area; `--rule <name>` lists the individual findings.

Two gates sit behind it, and the split is what keeps enforcement honest while the corpus still carries debt:

- **Blocking rules** run inside `validate:docs` and fail the build. A rule is promoted once the corpus is clean of it, so a change is never blocked by debt it did not create. Every rule on this page blocks today.
- **The baseline ratchet** is the holding pen for anything not yet clean. `scripts/docs/component-baseline.json` records how many findings each rule carries, and `aube run audit:components -- --baseline` fails if any rule gained one. A new rule lands there before it graduates; today it holds the `prose.*` and `heading.*` writing rules from [`AGENTS.md`](AGENTS.md). When a rule gains a finding, the audit lists that rule's findings in the files the change touched.

Findings are annotated inline on the pull request diff, on the line that caused them, scoped to the files the change touched.

Lowering a count is free — fix pages and the ratchet follows. Raising one is deliberate: run `aube run audit:components -- --update-baseline` and say in the commit why the debt grew. When a rule reaches zero, move it into `BLOCKING_RULES` so it can never come back.

`aube run fix:components` applies the two fixes that need no judgment: rewriting image paths against the page's own directory, and wrapping block-level media in `<Frame>`. It reports anything whose context makes wrapping a judgment call rather than guessing.

Judgment calls — which callout variant fits, whether an accordion is hiding the path — no gate can make for you.

## Components this site doesn't use

Not a prohibition list — a list of things that look applicable and aren't, so nobody relitigates them page by page.

| Component | Instead |
| --- | --- |
| `<Panel>` | Suppressed by `mode: "wide"`, which the landing pages use. Put the content in the page. |
| `<Tile>` | Needs bespoke 800×450 artwork per entry. `<Card>` for cross-area jumps. |
| `<Update>` | Changelog format; the product changelog lives outside these docs. |
| `<Banner>` | Site-level, configured in `docs.json`, not written into a page. |
| `<Prompt>` | Ships a Cursor deep-link; agent guidance goes in `.mintlify/skills/`. |
| `<ParamField>` / `<ResponseField>` | The API reference is generated from OpenAPI. |

`<Tooltip>`, `<Tree>`, and `<Visibility>` are unused but fit the site — a first use should be deliberate and consistent, not incidental.

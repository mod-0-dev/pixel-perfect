import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Checkbox,
  Cluster,
  Field,
  Grid,
  Heading,
  Input,
  PageHeader,
  PageHeaderActions,
  PageHeaderDescription,
  PageHeaderTitle,
  Progress,
  SegmentedControl,
  SegmentedControlItem,
  Stack,
  Text,
} from '@mod-0-dev/pixel-perfect';
import NextLink from 'next/link';
import type { CSSProperties } from 'react';

import { ComponentFinder } from '../harness/ComponentFinder';
import { Stage } from '../harness/Stage';
import { COMPONENTS } from './components/registry';

/**
 * The front door (0.10, D-104). A Server Component: the cards are links, the
 * stage and the component list are the client islands, and the composition on
 * the stage is rendered here and handed to it as children.
 *
 * It leads with the claim a screenshot cannot make — drag the stage and every
 * part answers to the box it was given — then the three places that show the
 * library's opinions rather than describe them, then every component by tier.
 * Grouped by tier because the tiers are the argument: atoms, then the only
 * components allowed to size others, then the controls that share one scale,
 * then the overlays. The list (harness/ComponentFinder.tsx) has a filter and
 * the tiers beside it, because seventy-odd cards are too many to scroll for.
 */

const START = [
  {
    href: '/examples',
    name: 'Examples',
    summary: 'Three screens built from the library and nothing else, on stages you can resize.',
  },
  {
    href: '/theme',
    name: 'Your accent, solved',
    summary: 'Pick a brand colour; the generator solves the palette and the contrast checks prove it.',
  },
  {
    href: '/rules',
    name: 'The rules',
    summary: 'The constitution: one sizing contract, no outer margins, and what is banned outright.',
  },
] as const;

const STATS = [
  { title: 'Deploys this week', value: '128', trend: '+12%', tone: 'success', progress: 82 },
  { title: 'Median build', value: '3m 41s', trend: '−18s', tone: 'success', progress: 64 },
  { title: 'Open incidents', value: '2', trend: '1 new', tone: 'warning', progress: 20 },
] as const;

function Composition() {
  return (
    <div className="hero__composition">
      <Stack gap="5">
        <PageHeader>
          <PageHeaderTitle level={2}>
            Launchpad <Badge tone="accent">Live</Badge>
          </PageHeaderTitle>
          <PageHeaderDescription>Everything shipping this sprint, at a glance.</PageHeaderDescription>
          <PageHeaderActions>
            <Button variant="outline">Export</Button>
            <Button tone="accent">New release</Button>
          </PageHeaderActions>
        </PageHeader>
        <Grid minItemInlineSize="13rem" gap="3">
          {STATS.map((stat) => (
            <Card key={stat.title}>
              <CardHeader>
                <Cluster justify="between" align="center" gap="2">
                  <Heading level={3} size="sm">
                    {stat.title}
                  </Heading>
                  <Badge tone={stat.tone}>{stat.trend}</Badge>
                </Cluster>
              </CardHeader>
              <CardBody>
                <Stack gap="2">
                  <Text size="lg" weight="semibold">
                    {stat.value}
                  </Text>
                  <Progress label={`${stat.title} against target`} value={stat.progress} />
                </Stack>
              </CardBody>
            </Card>
          ))}
        </Grid>
      </Stack>
    </div>
  );
}

/* The figure a stat tile leads with: Text's own size property (D-097). */
const FIGURE = {
  '--pp-text-size': 'var(--pp-font-size-8)',
  '--pp-text-line-height': 'var(--pp-line-height-tight)',
} as CSSProperties;

/*
 * The signature panel: one stat tile, made of the library's parts and
 * nothing else, so the first thing a visitor sees is the library at work.
 */
function Signature() {
  return (
    <Card className="signature">
      <CardBody>
        <Stack gap="4">
          <Cluster justify="between" align="center" gap="2">
            <span className="eyebrow">Signature · stat tile</span>
            <Badge tone="accent">Live</Badge>
          </Cluster>
          <Cluster align="baseline" gap="3">
            <Text weight="semibold" className="figure" style={FIGURE}>
              24,812
            </Text>
            <Text tone="muted">sessions / 24h</Text>
          </Cluster>
          <Progress label="Sessions against the daily target" value={72} />
          <Grid minItemInlineSize="7.5rem" gap="3">
            {TILES.map((tile) => (
              <div key={tile.label} className="tile">
                <span className="eyebrow">{tile.label}</span>
                <Text weight="semibold" tone={tile.tone} className="figure">
                  {tile.value}
                </Text>
              </div>
            ))}
          </Grid>
        </Stack>
      </CardBody>
    </Card>
  );
}

const TILES = [
  { label: 'Trend 7d', value: '+12.4%', tone: 'success' },
  { label: 'P95 latency', value: '128 ms', tone: 'warning' },
  { label: 'Uptime', value: '99.98%', tone: undefined },
] as const;

/*
 * The palette panel reads the live tokens, so it is right in either theme
 * and in any theme an app generates: page, surface, raised, border and text,
 * then the five solid fills.
 */
const SURFACES = [
  { name: 'page', value: 'var(--pp-color-bg-page)' },
  { name: 'surface', value: 'var(--pp-color-bg-surface)' },
  { name: 'raised', value: 'var(--pp-color-bg-raised)' },
  { name: 'border', value: 'var(--pp-color-border)' },
  { name: 'text', value: 'var(--pp-color-text)' },
] as const;
const FILLS = ['neutral', 'accent', 'success', 'warning', 'danger'] as const;

function PalettePanel() {
  return (
    <div className="glance">
      <div className="glance__head">
        <span className="eyebrow">Palette · solved</span>
        <span className="eyebrow">5 hues × 12 steps</span>
      </div>
      <ul className="swatches">
        {SURFACES.map((swatch) => (
          <li key={swatch.name} className="swatch">
            <span className="swatch__chip" style={{ backgroundColor: swatch.value }} />
            <span className="swatch__name">{swatch.name}</span>
          </li>
        ))}
        {FILLS.map((hue) => (
          <li key={hue} className="swatch">
            <span className="swatch__chip swatch__chip--solid" style={{ backgroundColor: `var(--pp-palette-${hue}-9)` }} />
            <span className="swatch__name">{hue}</span>
          </li>
        ))}
      </ul>
      <div className="ramp-strip" aria-hidden="true">
        {RAMP.map((step) => (
          <span key={step} style={{ backgroundColor: `var(--pp-palette-accent-${step})` }} />
        ))}
      </div>
      <span className="eyebrow">Accent · steps 1–12</span>
    </div>
  );
}

const RAMP = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

function SamplePanel() {
  return (
    <div className="glance">
      <div className="glance__head">
        <span className="eyebrow">Components · sample</span>
        <span className="eyebrow">
          5 / {COMPONENTS.length}
        </span>
      </div>
      <Stack gap="4">
        <Cluster gap="2">
          <Button tone="accent">Create</Button>
          <Button variant="outline">Filter</Button>
          <Button variant="ghost">Cancel</Button>
        </Cluster>
        <Field label="Search">
          <Input type="search" placeholder="Find a project" />
        </Field>
        <Cluster gap="4" align="center" data-pp-tone="accent">
          <SegmentedControl label="Range" defaultValue="now" size="sm">
            <SegmentedControlItem value="now">Now</SegmentedControlItem>
            <SegmentedControlItem value="7d">7d</SegmentedControlItem>
            <SegmentedControlItem value="30d">30d</SegmentedControlItem>
          </SegmentedControl>
          <Field label="Enabled" orientation="horizontal">
            <Checkbox defaultChecked />
          </Field>
        </Cluster>
        <Cluster gap="2">
          <Badge tone="accent">stable</Badge>
          <Badge tone="success">success</Badge>
          <Badge tone="warning">caution</Badge>
          <Badge tone="danger">error</Badge>
        </Cluster>
      </Stack>
    </div>
  );
}

function TypePanel() {
  return (
    <div className="glance">
      <div className="glance__head">
        <span className="eyebrow">Typography</span>
        <span className="eyebrow">Inter · JetBrains Mono</span>
      </div>
      <dl className="type">
        <div>
          <dt className="type__display">
            Aa<span className="dot">.</span>
          </dt>
          <dd className="eyebrow">Display · 600</dd>
        </div>
        <div>
          <dt>Quiet surfaces. Solved contrast.</dt>
          <dd className="eyebrow">Body · 400</dd>
        </div>
        <div>
          <dt className="type__label">Every colour solved for 4.5:1</dt>
          <dd className="eyebrow">Label · 500</dd>
        </div>
        <div>
          <dt className="type__mono">--pp-color-text</dt>
          <dd className="eyebrow">Mono · 400</dd>
        </div>
      </dl>
    </div>
  );
}

const FACTS = [
  { value: String(COMPONENTS.length), label: 'Components' },
  { value: '5', label: 'Solved hues' },
  { value: '4', label: 'Themes' },
  { value: '0', label: 'Width props' },
] as const;

export default function Home() {
  return (
    <>
      <section className="front" aria-labelledby="front-title">
        <div className="front__intro">
          <span className="eyebrow">React component library · MIT</span>
          <h1 className="wordmark" id="front-title">
            pixel-perfect<span className="dot">.</span>
          </h1>
          <p className="front__lede">
            A component library with opinions, and the proofs. Every part answers to the box it is
            given, never to the window. Every colour is solved for its contrast in both themes. Every
            control is the native element underneath.
          </p>
          <Cluster gap="3">
            <Button tone="accent" asChild>
              <NextLink href="#components">Browse components</NextLink>
            </Button>
            <Button variant="outline" asChild>
              <NextLink href="/rules">Read the rules</NextLink>
            </Button>
          </Cluster>
          <dl className="facts">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dd>{fact.value}</dd>
                <dt className="eyebrow">{fact.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <Signature />
      </section>

      <section className="panels" aria-label="The library at a glance">
        <PalettePanel />
        <SamplePanel />
        <TypePanel />
      </section>

      <section className="tier" aria-labelledby="stage-title">
        <div className="tier__head">
          <span className="eyebrow">The first claim</span>
          <Heading level={2} size="lg" id="stage-title">
            Drag the stage
          </Heading>
          <Text tone="muted">
            Nothing below knows the window. Make the frame a phone&rsquo;s width and every part answers to
            it, while the page stays as wide as it was.
          </Text>
        </div>
        <Stage label="Dashboard preview">
          <Composition />
        </Stage>
      </section>

      <section className="tier" aria-labelledby="start">
        <div className="tier__head">
          <span className="eyebrow">Start here</span>
          <Heading level={2} size="lg" id="start">
            The library&rsquo;s opinions, shown
          </Heading>
          <Text tone="muted">Three places that show what the library believes rather than describe it.</Text>
        </div>
        <ul className="cards">
          {START.map((place) => (
            <li key={place.href}>
              <NextLink href={place.href} className="card">
                <span className="card__name">{place.name}</span>
                <span className="card__summary">{place.summary}</span>
              </NextLink>
            </li>
          ))}
        </ul>
      </section>

      <ComponentFinder />

      <section className="tier" aria-labelledby="foundations">
        <div className="tier__head">
          <Heading level={2} size="lg" id="foundations">
            <span className="tier__number">Tier 0</span> Foundations
          </Heading>
          <Text tone="muted">What the components stand on, drawn rather than described.</Text>
        </div>
        <ul className="cards">
          <li>
            <NextLink href="/tokens" className="card">
              <span className="card__tier">0.2</span>
              <span className="card__name">Tokens</span>
              <span className="card__summary">
                Every ramp, the three solved off-ramp steps, and the dimensional scales.
              </span>
            </NextLink>
          </li>
          <li>
            <NextLink href="/harness" className="card">
              <span className="card__tier">0.6</span>
              <span className="card__name">Harness self-check</span>
              <span className="card__summary">
                Proves the overflow flag fires before any result from it is trusted.
              </span>
            </NextLink>
          </li>
        </ul>
      </section>
    </>
  );
}

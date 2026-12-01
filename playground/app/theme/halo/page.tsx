/*
 * The Halo direction (D-113): a dark dashboard look — a near-black, tinted
 * substrate, one vivid indigo carrying white text, neon status colours —
 * put through the library's own generator and checks, and shown beside the
 * library's dark theme with everything else held equal.
 *
 * A Server Component: `createTheme` is pure, so the stylesheet is solved at
 * render and the page arrives wearing it. Only its dark block is used, and
 * it is scoped to the right-hand pane, so the left pane and the chrome are
 * the library as it ships.
 */
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import {
  Badge,
  Button,
  Card,
  CardBody,
  Checkbox,
  Cluster,
  CodeBlock,
  Field,
  Grid,
  Input,
  SegmentedControl,
  SegmentedControlItem,
  Stack,
  Text,
  type Tone,
} from '@mod-0-dev/pixel-perfect';
import { createTheme } from '@mod-0-dev/pixel-perfect/theme';

import '../theme.css';
import './halo.css';

export const metadata: Metadata = {
  title: 'Halo — pixel-perfect',
  description: 'A dark dashboard direction, solved by the library’s own generator and shown beside its dark theme.',
};

/* Every value as the mock-up drew it. */
const HALO = {
  accent: '#5B6BFF',
  neutral: 'accent',
  success: '#2BE08C',
  warning: '#F5D547',
  danger: '#FF3A5C',
  surfaces: 'deep',
  accentText: 'white',
} as const;

const COMMAND =
  'npx pixel-perfect theme --accent "#5B6BFF" --neutral accent --success "#2BE08C" --warning "#F5D547" --danger "#FF3A5C" --surfaces deep --accent-text white --out src/halo.css';

/*
 * The theme's dark block, re-scoped to the Halo pane. The pane carries
 * `data-pp-theme="dark"` too, so the library's semantic set is declared on
 * the same element and resolves against this palette (D-011).
 */
function haloScope() {
  const theme = createTheme({ ...HALO, command: COMMAND });
  const dark = theme.css.split('[data-pp-theme="dark"] {')[1]?.split('\n  }\n')[0] ?? '';
  return {
    css: `@layer pp.overrides {\n  .halo-pane[data-pp-theme="dark"] {${dark}\n  }\n}\n`,
    theme,
  };
}

/*
 * As drawn and as solved. Ratios from the library's contrast function on the
 * mock-up's hex values; the solved column is the generated theme's own
 * summary or the floor its checks hold the token to.
 */
const PAIRS = [
  { pair: 'White label on the indigo button', drawn: '4.21:1', solved: '4.67:1', note: 'the fill darkens from L 0.60 to 0.575' },
  { pair: 'Indigo text on a raised surface', drawn: '3.86:1', solved: '≥ 4.5:1', note: 'accent text is solved, not the fill colour' },
  { pair: 'Hairline border on a card', drawn: '1.33:1', solved: '1.3–1.5:1', note: 'decorative, like the library’s own (no obligation)' },
  { pair: 'Lime, amber and cyan text on a card', drawn: '9.4–12.6:1', solved: '≥ 4.5:1', note: 'already far past AA; kept vivid' },
] as const;

const FIGURE = {
  '--pp-text-size': 'var(--pp-font-size-8)',
  '--pp-text-line-height': 'var(--pp-line-height-tight)',
} as CSSProperties;

const STATS: ReadonlyArray<{ label: string; value: string; tone?: Tone }> = [
  { label: 'Trend 7d', value: '+12.4%', tone: 'success' },
  { label: 'P95 latency', value: '128 ms', tone: 'warning' },
  { label: 'Uptime', value: '99.98%' },
];

const BADGES: ReadonlyArray<{ tone: Tone; label: string }> = [
  { tone: 'accent', label: 'v1.0' },
  { tone: 'success', label: 'success' },
  { tone: 'warning', label: 'caution' },
  { tone: 'neutral', label: 'live' },
  { tone: 'danger', label: 'error' },
];

/** The same composition in both panes; only the palette differs. */
function Sample({ id }: { id: string }) {
  return (
    <Stack gap="4">
      <Card>
        <CardBody>
          <Stack gap="4">
            <Cluster gap="3" justify="between">
              <Text size="sm" tone="muted" className="halo-eyebrow">
                Signature · stat tile
              </Text>
              <Badge tone="accent" size="sm">
                Active session
              </Badge>
            </Cluster>
            <Cluster gap="3" align="baseline">
              <Text weight="semibold" className="halo-figure" style={FIGURE}>
                24,812
              </Text>
              <Text tone="muted">sessions / 24h</Text>
            </Cluster>
            <Text size="sm" tone="muted">
              Tracked across all production regions · last updated 8s ago
            </Text>
            <Grid minItemInlineSize="8rem" gap="3">
              {STATS.map((stat) => (
                <div key={stat.label} className="halo-stat">
                  <Stack gap="1">
                    <Text size="sm" tone="muted" className="halo-eyebrow">
                      {stat.label}
                    </Text>
                    <Text weight="semibold" tone={stat.tone} className="halo-figure">
                      {stat.value}
                    </Text>
                  </Stack>
                </div>
              ))}
            </Grid>
          </Stack>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <Stack gap="4">
            <Text size="sm" tone="muted" className="halo-eyebrow">
              Components · sample
            </Text>
            <Cluster gap="2">
              <Button tone="accent">Create</Button>
              <Button variant="outline">Filter</Button>
              <Button variant="ghost">Cancel</Button>
            </Cluster>
            <Field label="Search">
              <Input placeholder="Find a project" />
            </Field>
            {/* An app that wants its selection in the accent says so with
                a tone context (D-007), here as in the library's dark pane. */}
            <Cluster gap="4" data-pp-tone="accent">
              <SegmentedControl label={`Range ${id}`} defaultValue="now" size="sm">
                <SegmentedControlItem value="now">Now</SegmentedControlItem>
                <SegmentedControlItem value="7d">7d</SegmentedControlItem>
                <SegmentedControlItem value="30d">30d</SegmentedControlItem>
              </SegmentedControl>
              <Field label="Enabled" orientation="horizontal">
                <Checkbox defaultChecked />
              </Field>
            </Cluster>
            <Cluster gap="2">
              {BADGES.map((badge) => (
                <Badge key={badge.label} tone={badge.tone} size="sm">
                  {badge.label}
                </Badge>
              ))}
            </Cluster>
          </Stack>
        </CardBody>
      </Card>
    </Stack>
  );
}

export default function HaloPage() {
  const { css, theme } = haloScope();
  return (
    <>
      <style>{css}</style>
      <h1>Halo, solved</h1>
      <p>
        A dark dashboard direction: a near-black, tinted substrate in three tiers, hairline borders, one
        vivid indigo for action and neon status colours. Its values go through the library&rsquo;s own
        generator and the {theme.checks.checked} checks its own tokens pass ({theme.checks.failures.length === 0
          ? 'all passing'
          : `${theme.checks.failures.length} failing`}
        ). Both panes below are the library&rsquo;s dark theme with the same components and the same
        type; only the palette differs.
      </p>

      <section>
        <h2>Side by side</h2>
        <Grid minItemInlineSize="20rem" gap="4" align="start">
          <Stack gap="2">
            <Text weight="semibold">The library&rsquo;s dark theme</Text>
            <div className="halo-frame" data-pp-theme="dark">
              <Sample id="default" />
            </div>
          </Stack>
          <Stack gap="2">
            <Text weight="semibold">Halo</Text>
            <div className="halo-frame halo-pane" data-pp-theme="dark">
              <Sample id="halo" />
            </div>
          </Stack>
        </Grid>
      </section>

      <section>
        <h2>As drawn, as solved</h2>
        <p>
          Two of the mock-up&rsquo;s pairs fail WCAG AA as drawn. The generator keeps the look and moves
          each value only as far as its text needs.
        </p>
        <Stack gap="3">
          {PAIRS.map((row) => (
            <div key={row.pair} className="halo-pair">
              <Text weight="medium">{row.pair}</Text>
              <Text size="sm" tone="muted">
                Drawn {row.drawn} · solved {row.solved} · {row.note}
              </Text>
            </div>
          ))}
        </Stack>
      </section>

      <section>
        <h2>Not covered</h2>
        <p>
          The mock-up&rsquo;s cyan is a fifth status colour. The library has four tones, so &ldquo;live&rdquo;
          is neutral here; a cyan <code>info</code> tone would be a new tone on every toned component, not a
          theme option. The glow along the stat tile&rsquo;s top edge and the chart are the app&rsquo;s.
        </p>
      </section>

      <section>
        <h2>Make it</h2>
        <CodeBlock title="Terminal" language="sh" code={COMMAND} wrap />
      </section>
    </>
  );
}

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import test from 'node:test';

const ROOT = path.resolve(import.meta.dirname, '../..');
const REQUIRED_VERSION = '3.26.0';

interface Alert {
  Check: string;
  Line: number;
  Match: string;
}

function vale(args: string[], input?: string) {
  const result = spawnSync('vale', args, { cwd: ROOT, input, encoding: 'utf8' });
  if (result.error !== undefined) {
    throw new Error(`Vale ${REQUIRED_VERSION} must be on PATH to test the prose rules: ${result.error.message}`);
  }
  return result;
}

/** Lints an MDX page body and returns each alert as `Check:line:match`. */
function lint(body: string): string[] {
  const page = `---\ntitle: Page\ndescription: A page\n---\n\n${body}\n`;
  const result = vale(['--config', '.vale.ini', '--ext', '.mdx', '--output', 'JSON'], page);
  const report = JSON.parse(result.stdout || '{}') as Record<string, Alert[]>;
  return Object.values(report)
    .flat()
    .map(({ Check, Line, Match }) => `${Check.replace('Lightdash.', '')}:${Line - 5}:${Match}`);
}

function checks(body: string): string[] {
  return lint(body).map((alert) => alert.split(':')[0] ?? '');
}

function versionParts(version: string): number[] {
  return version.split('.').map(Number);
}

test(`runs Vale ${REQUIRED_VERSION} or later, the version Mintlify's CI check runs`, () => {
  const installed = /\d+\.\d+\.\d+/.exec(vale(['--version']).stdout)?.[0] ?? '0.0.0';
  const [major = 0, minor = 0, patch = 0] = versionParts(installed);
  const [needMajor = 0, needMinor = 0, needPatch = 0] = versionParts(REQUIRED_VERSION);
  const sufficient = major !== needMajor ? major > needMajor
    : minor !== needMinor ? minor > needMinor
      : patch >= needPatch;
  assert.ok(sufficient, `Vale ${installed} is older than ${REQUIRED_VERSION}`);
});

test('flags words that claim ease or quality, outside code', () => {
  const body = [
    'You can simply run the command, and it is Easily undone.',
    '',
    'Run `simply` or:',
    '',
    '```bash',
    'echo "a powerful, seamless example"',
    '```',
    '',
    'A seamlessly powerful sentence.',
  ].join('\n');

  assert.deepEqual(lint(body), [
    'FillerWords:1:simply',
    'FillerWords:1:Easily',
    'FillerWords:9:seamlessly',
    'FillerWords:9:powerful',
  ]);
  assert.deepEqual(lint('Add just one filter, then ease the limit.'), []);
});

test('leaves bold UI labels as the product spells them', () => {
  assert.deepEqual(lint('Select **Analyse this view** to start, or pick a **Colour**.'), []);
  assert.deepEqual(lint('Pick a colour for the series.'), ['USSpelling:1:colour']);
});

test('flags narration of what the screen does after an action', () => {
  assert.deepEqual(lint('Select **Save**. An "Agent identity saved." notification confirms it.'), [
    'InterfaceNarration:1:notification confirms',
  ]);
  assert.deepEqual(checks('If you have unsaved changes, a confirmation dialog will appear.'), ['InterfaceNarration']);
  assert.deepEqual(checks('A success message shows the role.'), ['InterfaceNarration']);
  assert.deepEqual(lint('The menu appears once a chart has two or more series.'), []);
  assert.deepEqual(lint('Select **Save**, then confirm the change.'), []);
});

test('flags a paragraph that repeats the table of contents, not a lookup table', () => {
  const body = [
    'This page covers [planning](#plan), [creating](#create), [charts](#add-charts), and [filters](#add-filters).',
    '',
    'Supports the shared [compilation](#compilation), [deployment](#deployment), and [preview options](#preview).',
    '',
    '| [a](#a) | [b](#b) | [c](#c) | [d](#d) |',
    '| --- | --- | --- | --- |',
    '',
    'See [filters](#filters), then [filters](#filters) again, [filters](#filters), and [filters](#filters).',
    '',
    'See [a](/other#a), [b](/other#b), [c](/other#c), and [d](/other#d).',
    '',
    '```md',
    '[a](#a) [b](#b) [c](#c) [d](#d)',
    '```',
  ].join('\n');

  assert.deepEqual(checks(body), ['AnchorIndex']);
  assert.equal(lint(body)[0]?.split(':')[1], '1');
});

test('flags headings that name no topic or ask a question', () => {
  const body = [
    '## Overview',
    '',
    '### What are skills?',
    '',
    '## Create a dashboard',
    '',
    '## Who is "Unknown user"? <Badge>Beta</Badge>',
    '',
    '```md',
    '## Introduction',
    '## Why?',
    '```',
    '',
    '## Overview of roles',
  ].join('\n');

  assert.deepEqual(
    lint(body).map((alert) => alert.split(':').slice(0, 2).join(':')),
    ['OverviewHeading:1', 'QuestionHeading:3', 'QuestionHeading:7'],
  );
});

test('flags emoji in headings, not in prose', () => {
  const body = ['## 🚀 Quick start', '', '## ✍️ Contributing', '', '## Create a dashboard', '', 'A rocket 🚀 in prose.'].join('\n');
  assert.deepEqual(
    lint(body).map((alert) => alert.split(':').slice(0, 2).join(':')),
    ['HeadingEmoji:1', 'HeadingEmoji:3'],
  );
});

test('flags prose that narrates a product change, not facts that mention time', () => {
  assert.deepEqual(checks('Dashboards now support tabs.'), ['CurrentState']);
  assert.deepEqual(checks('The setting has been renamed to **Timezone**.'), ['CurrentState']);
  assert.deepEqual(checks('Scheduled exports are coming soon.'), ['CurrentState']);
  assert.deepEqual(lint('Autopilot finds charts referencing fields that no longer exist.'), []);
  assert.deepEqual(lint('The homepage lists recently viewed content.'), []);
  assert.deepEqual(lint('The field is used to filter the dashboard.'), []);
});

test('flags formula transitions and generated-sounding phrasing', () => {
  assert.deepEqual(checks("It's worth noting that filters apply to every tile."), ['Transitions']);
  assert.deepEqual(checks('Additionally, the chart refreshes.'), ['Transitions']);
  assert.deepEqual(lint('The query runs afresh.'), ['PlainWords:1:afresh']);
  assert.deepEqual(lint('Leverage the cache in order to cut warehouse costs.'), [
    'PlainWords:1:Leverage',
    'PlainWords:1:in order to',
  ]);
});

test('flags intensifiers that add emphasis without information', () => {
  assert.deepEqual(lint('This is a very common setup.'), ['Intensifiers:1:very']);
  assert.deepEqual(lint('This is a common setup.'), []);
});

/** A sentence of distinct letter-only words, so no word repeats. */
function sentence(words: number): string {
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  const parts = Array.from({ length: words }, (_, index) => `w${letters[Math.floor(index / 26)]}${letters[index % 26]}`);
  return `${parts.join(' ')}.`;
}

test('flags sentences over 40 words', () => {
  const long = sentence(41);
  const short = sentence(40);
  assert.deepEqual(checks(long), ['Wordiness']);
  assert.deepEqual(lint(short), []);
});

test('flags a repeated word', () => {
  assert.deepEqual(checks('Include it on on the chart.'), ['Vale.Repetition']);
});

test('lints pages, not agent guidance or repository tooling', () => {
  const result = vale(['--output', 'JSON', 'AGENTS.md', 'README.md', '.mintlify/ia-rules.md']);
  assert.deepEqual(JSON.parse(result.stdout || '{}'), {});
});

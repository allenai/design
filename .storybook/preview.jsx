import { useLayoutEffect } from 'react';

import earthRangerTokens from '../earthranger/tokens.css?inline';
import erLegacyTokens from '../er-legacy/tokens.css?inline';

import './preview.css';

const TOKENS_BY_SYSTEM = {
  earthranger: earthRangerTokens,
  'er-legacy': erLegacyTokens,
};

// Both token files declare the same --er-* variables, so loading one or the
// other is what themes every component.
const ThemeDecorator = (Story, context) => {
  const system = context.globals.system;
  const mode = context.globals.mode;

  useLayoutEffect(() => {
    let style = document.getElementById('er-tokens');
    if (!style) {
      style = document.createElement('style');
      style.id = 'er-tokens';
      document.head.prepend(style);
    }
    style.textContent = TOKENS_BY_SYSTEM[system];
    document.documentElement.dataset.theme = mode;
  }, [mode, system]);

  return <div className={`storyCanvas ${context.viewMode === 'docs' ? 'inDocs' : ''}`}>
    <Story />
  </div>;
};

const preview = {
  decorators: [ThemeDecorator],
  globalTypes: {
    mode: {
      description: 'Light or dark mode',
      toolbar: {
        dynamicTitle: true,
        icon: 'mirror',
        items: [
          { icon: 'sun', title: 'Light', value: 'light' },
          { icon: 'moon', title: 'Dark', value: 'dark' },
        ],
      },
    },
    system: {
      description: 'The design system whose tokens style the components',
      toolbar: {
        dynamicTitle: true,
        icon: 'paintbrush',
        items: [
          { title: 'ER Legacy (EarthRanger Web)', value: 'er-legacy' },
          { title: 'EarthRanger', value: 'earthranger' },
        ],
      },
    },
  },
  initialGlobals: {
    mode: 'light',
    system: 'er-legacy',
  },
  parameters: {
    a11y: { test: 'error' },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default preview;

import { useState } from 'react';
import { fn } from 'storybook/test';

import topographicMap from '../../.storybook/assets/topographic-map.png';

import FeatureTip from './index.jsx';

const IMAGE = { alt: 'A topographic map of the reserve', src: topographicMap };

const SINGLE_STEP = {
  badge: 'New in beta',
  body: 'Ask questions about your events and patrols in plain language and get answers and charts back.',
  title: 'Meet Atlas',
};

const TUTORIAL_STEPS = [
  { body: 'Tap Sync on the Status page to manually check for updates to all EarthRanger data.', title: 'Sync Your Device' },
  { body: 'Press and hold anywhere on the map to create an event at that location.', title: 'Create An Event' },
  { body: 'Tap the pencil icon on an event draft to manually edit the location of this event.', title: 'Edit Event Location' },
];

// Stands in for something like an app's own animation: real text, so it is
// translated with the page, in the image's place.
const ExampleMedia = () => <div style={{ background: 'var(--er-blue-3)', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', fontSize: '0.75rem', gap: '0.5rem', justifyContent: 'center', padding: '0.75rem', width: '100%' }}>
  <p style={{ alignSelf: 'flex-end', background: 'var(--er-ui-cta-secondary)', borderRadius: '0.5rem 0.5rem 0 0.5rem', color: 'var(--er-ui-text-primary-text)', margin: 0, padding: '0.375rem 0.5rem' }}>Hey Atlas!</p>
  <p style={{ alignSelf: 'flex-start', background: 'var(--er-ui-background-primary-background)', borderRadius: '0.5rem 0.5rem 0.5rem 0', color: 'var(--er-ui-text-primary-text)', margin: 0, padding: '0.375rem 0.5rem' }}>I’m here to help. What are you looking at today?</p>
</div>;

const DESCRIPTION = `A callout that introduces a feature, once or as a short walkthrough. It follows
the tooltip designs in the Mobile Figma file (Subjects and Events on Map → Tooltip) and is
styled entirely by the \`--er-*\` tokens, so it matches whichever ER design system the host
app loads. Switch systems and modes from the toolbar.

It has three variants:

- **Image**: give a step an \`image\` (\`{ src, alt }\`) to show it above the body.
- **Tutorial**: pass more than one step and the tip shows a count, Back and Next,
  ending in Close (or \`doneButtonLabel\`). A single step shows only Close.
- **Pointer**: with \`hasPointer\` (the default) it is pinned to \`target\` and points
  at it; without, it floats centered over the page and needs no target.

A step can also carry a \`badge\`, such as "New in beta", above its title, or beside
it with \`badgePlacement: 'inline'\`.

In place of an image a step can show \`media\`, any element such as an animation with
real text that is translated with the page. With \`onMediaClick\` (and a \`mediaLabel\`
for screen readers) the image or media becomes a button, such as one that opens the
feature.

It never takes focus when it appears, so it does not interrupt someone mid-task;
Escape closes it once focus is inside. It holds no copy of its own: pass translated
button text through \`labels\`. Showing it only once is up to the host app, such as
by remembering in localStorage that it was closed.`;

// The tip renders inside the story's frame, which `contain` makes the box the
// centered variant is fixed to, so stories sit inline on the Docs page and
// follow the toolbar's system and mode.
const FeatureTipStory = ({ badge, hasImage, hasMedia, hasPointer, isBadgeInline, isMediaClickable, isTutorial, ...otherProps }) => {
  const [container, setContainer] = useState(null);
  const [isShown, setIsShown] = useState(true);
  const [target, setTarget] = useState(null);

  const steps = (isTutorial ? TUTORIAL_STEPS : [{ ...SINGLE_STEP, badge }])
    .map((step) => hasImage ? { ...step, image: IMAGE } : step)
    .map((step) => hasMedia ? { ...step, media: <ExampleMedia /> } : step)
    .map((step) => isBadgeInline ? { ...step, badgePlacement: 'inline' } : step)
    .map((step) => isMediaClickable ? { ...step, mediaLabel: 'Open Atlas', onMediaClick: otherProps.onMediaClick } : step);

  const onClose = () => {
    setIsShown(false);
    otherProps.onClose();
  };

  return <div ref={setContainer} style={{ contain: 'layout', minHeight: '26rem', position: 'relative' }}>
    <button
      onClick={() => setIsShown(true)}
      ref={setTarget}
      style={{ background: 'rgb(0 0 0 / 80%)', border: 'none', color: 'white', fontSize: '0.75rem', height: '5.5rem', width: '5rem' }}
      type="button"
    >
      {hasPointer ? 'Target' : 'Show tip'}
    </button>

    {!!container && <FeatureTip
      {...otherProps}
      container={container}
      hasPointer={hasPointer}
      onClose={onClose}
      show={isShown}
      steps={steps}
      target={target}
    />}
  </div>;
};

const meta = {
  args: {
    badge: SINGLE_STEP.badge,
    hasImage: false,
    hasMedia: false,
    hasPointer: true,
    isBadgeInline: false,
    isMediaClickable: false,
    isTutorial: false,
    onClose: fn(),
    onMediaClick: fn(),
    placement: 'right',
  },
  argTypes: {
    badge: {
      control: 'text',
      description: 'Story control: the badge of the single step. In code, set `badge` on a step.',
      table: { category: 'Variants' },
    },
    container: {
      control: false,
      description: 'The element the tip renders into. `document.body` by default; '
        + 'a centered tip is fixed to it when it sets `transform` or `contain`.',
    },
    doneButtonLabel: {
      control: 'text',
      description: "The last step's primary button. `labels.close` when not given.",
    },
    hasImage: {
      control: 'boolean',
      description: 'Story control: gives every step an image. In code, set `image` on a step.',
      table: { category: 'Variants' },
    },
    hasMedia: {
      control: 'boolean',
      description: 'Story control: shows an example element in place of the image. In code, set `media` on a step.',
      table: { category: 'Variants' },
    },
    hasPointer: {
      control: 'boolean',
      description: 'Points at `target` when true; floats centered over the page when false.',
      table: { category: 'Variants', defaultValue: { summary: 'true' } },
    },
    isBadgeInline: {
      control: 'boolean',
      description: "Story control: puts the badge beside the title. In code, set `badgePlacement: 'inline'` on a step.",
      table: { category: 'Variants' },
    },
    isMediaClickable: {
      control: 'boolean',
      description: 'Story control: makes the image or media a button. In code, set `onMediaClick` and `mediaLabel` on a step.',
      table: { category: 'Variants' },
    },
    isTutorial: {
      control: 'boolean',
      description: 'Story control: three steps instead of one. In code, pass more than one step.',
      table: { category: 'Variants' },
    },
    labels: {
      control: 'object',
      description: 'Button text, for translation: `{ back, close, dismiss, next, stepCount(current, total) }`. '
        + 'Any left out fall back to English.',
    },
    onClose: {
      description: 'Called by the dismiss button, Escape, and the last step unless `onDone` is given.',
    },
    onMediaClick: {
      description: 'Story only: called when the clickable image or media is clicked. In code, set `onMediaClick` on a step.',
      table: { category: 'Variants' },
    },
    onDone: {
      description: "Called by the last step's primary button instead of `onClose`, such as to open the feature.",
    },
    placement: {
      control: 'select',
      description: 'Which side of `target` the tip prefers. It flips when there is no room. Only with a pointer.',
      options: ['top', 'right', 'right-start', 'bottom', 'left'],
      table: { defaultValue: { summary: 'right' } },
    },
    show: { control: false, description: 'Whether the tip is shown.' },
    steps: {
      control: false,
      description: "The steps, each `{ title, body, badge?, badgePlacement?: 'inline', image?: { src, alt }, "
        + 'media?, onMediaClick?, mediaLabel? }`.',
    },
    target: { control: false, description: 'The element a tip with a pointer points at.' },
  },
  component: FeatureTip,
  parameters: {
    docs: {
      description: { component: DESCRIPTION },
      story: { inline: true },
    },
  },
  render: (args) => <FeatureTipStory {...args} />,
  title: 'Components/FeatureTip',
};

export const Playground = {};

export const SingleWithPointer = {
  name: 'Single · pointer',
};

export const SingleWithMedia = {
  args: { doneButtonLabel: 'Try it', hasMedia: true, isBadgeInline: true, isMediaClickable: true, placement: 'right-start' },
  name: 'Single · media · pointer',
};

export const SingleWithImage = {
  args: { hasImage: true },
  name: 'Single · image · pointer',
};

export const Tutorial = {
  args: { badge: undefined, isTutorial: true },
  name: 'Tutorial · pointer',
};

export const TutorialWithImages = {
  args: { badge: undefined, hasImage: true, isTutorial: true },
  name: 'Tutorial · image · pointer',
};

export const SingleWithoutPointer = {
  args: { hasPointer: false },
  name: 'Single · no pointer',
};

export const TutorialWithoutPointer = {
  args: { badge: undefined, hasImage: true, hasPointer: false, isTutorial: true },
  name: 'Tutorial · image · no pointer',
};

export const WithoutBadge = {
  args: { badge: undefined },
  name: 'Single · no badge',
};

export default meta;

import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import Card, { DEFAULT_LABELS } from './Card.jsx';

describe('FeatureTip - Card', () => {
  let onBack, onClose, onDone, onNext, step;
  beforeEach(() => {
    onBack = vi.fn();
    onClose = vi.fn();
    onDone = vi.fn();
    onNext = vi.fn();
    step = { body: 'Tap Sync to check for updates.', title: 'Sync Your Device' };
  });

  const renderCard = (props) => render(<Card
    labels={DEFAULT_LABELS}
    onBack={onBack}
    onClose={onClose}
    onDone={onDone}
    onNext={onNext}
    step={step}
    stepCount={1}
    stepIndex={0}
    titleId="title"
    {...props}
  />);

  test('shows the title and body of its step', () => {
    renderCard();

    expect(screen.getByRole('heading', { name: 'Sync Your Device' })).toHaveAttribute('id', 'title');
    expect(screen.getByText('Tap Sync to check for updates.')).toBeVisible();
  });

  test('shows the image of a step that has one', () => {
    step.image = { alt: 'The Sync button', src: 'sync.png' };
    renderCard();

    expect(screen.getByRole('img', { name: 'The Sync button' })).toHaveAttribute('src', 'sync.png');
  });

  test('does not show an image for a step without one', () => {
    renderCard();

    expect(screen.queryByRole('img')).toBeNull();
  });

  test('shows the badge of a step that has one', () => {
    step.badge = 'New in beta';
    renderCard();

    expect(screen.getByText('New in beta')).toBeVisible();
  });

  test('shows only a Close button, with no count, as a single tip', async () => {
    renderCard();

    expect(screen.queryByText('1 of 1')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Next' })).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Close' }));

    expect(onDone).toHaveBeenCalledTimes(1);
  });

  test('shows the count and a Next button on the first step of a tutorial', async () => {
    renderCard({ stepCount: 3 });

    expect(screen.getByText('1 of 3')).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(onNext).toHaveBeenCalledTimes(1);
  });

  test('shows Back and Next on a middle step of a tutorial', async () => {
    renderCard({ stepCount: 3, stepIndex: 1 });

    expect(screen.getByText('2 of 3')).toBeVisible();

    await userEvent.click(screen.getByRole('button', { name: 'Back' }));

    expect(onBack).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Next' })).toBeVisible();
  });

  test('shows Back and the done button on the last step of a tutorial', async () => {
    renderCard({ doneButtonLabel: 'Try it', stepCount: 3, stepIndex: 2 });

    expect(screen.getByRole('button', { name: 'Back' })).toBeVisible();

    await userEvent.click(screen.getByRole('button', { name: 'Try it' }));

    expect(onDone).toHaveBeenCalledTimes(1);
  });

  test('uses the labels it is given', () => {
    renderCard({
      labels: { ...DEFAULT_LABELS, next: 'Siguiente', stepCount: (current, total) => `${current} de ${total}` },
      stepCount: 3,
    });

    expect(screen.getByRole('button', { name: 'Siguiente' })).toBeVisible();
    expect(screen.getByText('1 de 3')).toBeVisible();
  });

  test('closes from its dismiss button', async () => {
    renderCard();

    await userEvent.click(screen.getByRole('button', { name: 'Dismiss tip' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

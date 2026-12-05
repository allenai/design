import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import FeatureTip from './index.jsx';

describe('FeatureTip', () => {
  let onClose, onDone, steps, target;
  beforeEach(() => {
    onClose = vi.fn();
    onDone = vi.fn();
    steps = [
      { body: 'Tap Sync to check for updates.', title: 'Sync Your Device' },
      { body: 'Press and hold on the map.', title: 'Create An Event' },
      { body: 'Tap the pencil icon.', title: 'Edit Event Location' },
    ];

    target = document.createElement('button');
    document.body.appendChild(target);
  });

  afterEach(() => {
    target.remove();
  });

  const renderFeatureTip = (props) => render(
    <FeatureTip onClose={onClose} show steps={steps} target={target} {...props} />
  );

  test('points at its target with a dialog named by the first step', () => {
    renderFeatureTip();

    expect(screen.getByRole('dialog', { name: 'Sync Your Device' })).toBeVisible();
    expect(screen.getByTestId('featureTip-pointer')).toBeInTheDocument();
  });

  test('floats as a box without a pointer when it has none', () => {
    renderFeatureTip({ hasPointer: false, target: undefined });

    expect(screen.getByRole('dialog', { name: 'Sync Your Device' })).toBeVisible();
    expect(screen.getByTestId('featureTip-box')).toBeInTheDocument();
    expect(screen.queryByTestId('featureTip-pointer')).toBeNull();
  });

  test('renders inside the container it is given', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);

    renderFeatureTip({ container, hasPointer: false });

    expect(container).toContainElement(screen.getByRole('dialog', { name: 'Sync Your Device' }));

    container.remove();
  });

  test('does not render while it is not shown', () => {
    renderFeatureTip({ show: false });

    expect(screen.queryByRole('dialog')).toBeNull();
  });

  test('does not render with a pointer until it has a target', () => {
    renderFeatureTip({ target: null });

    expect(screen.queryByRole('dialog')).toBeNull();
  });

  test('walks forward and back through the steps of a tutorial', async () => {
    renderFeatureTip();

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByRole('dialog', { name: 'Create An Event' })).toBeVisible();

    await userEvent.click(screen.getByRole('button', { name: 'Back' }));

    expect(screen.getByRole('dialog', { name: 'Sync Your Device' })).toBeVisible();
  });

  test('closes from the last step of a tutorial', async () => {
    renderFeatureTip();

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('calls onDone instead of onClose from the last step when given one', async () => {
    renderFeatureTip({ doneButtonLabel: 'Try it', onDone, steps: [steps[0]] });

    await userEvent.click(screen.getByRole('button', { name: 'Try it' }));

    expect(onDone).toHaveBeenCalledTimes(1);
    expect(onClose).not.toHaveBeenCalled();
  });

  test('fills in English for labels it is not given', () => {
    renderFeatureTip({ labels: { next: 'Suivant' } });

    expect(screen.getByRole('button', { name: 'Suivant' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Dismiss tip' })).toBeVisible();
  });

  test('closes on Escape while focus is inside it', async () => {
    renderFeatureTip({ hasPointer: false });

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    await userEvent.keyboard('{Escape}');

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('does not take focus when it appears', () => {
    renderFeatureTip();

    expect(document.body).toHaveFocus();
  });
});

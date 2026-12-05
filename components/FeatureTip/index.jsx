import { useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { arrow, autoUpdate, flip, offset, shift, useFloating } from '@floating-ui/react-dom';

import Card, { DEFAULT_LABELS } from './Card.jsx';

import styles from './FeatureTip.module.css';

// The beak is a 16px square turned 45°, so half of it, 8px, sticks out.
const BEAK_OVERHANG = 8;
const DISTANCE_FROM_TARGET = 12;

const OPPOSITE_SIDES = { bottom: 'top', left: 'right', right: 'left', top: 'bottom' };

const FloatingTip = ({ children, container, placement, target, ...otherProps }) => {
  const beakRef = useRef(null);

  const floating = useFloating({
    elements: { reference: target },
    middleware: [
      offset(DISTANCE_FROM_TARGET),
      flip(),
      shift({ padding: 8 }),
      arrow({ element: beakRef, padding: 12 }),
    ],
    placement,
    whileElementsMounted: autoUpdate,
  });

  const beakSide = OPPOSITE_SIDES[floating.placement.split('-')[0]];
  const beakPosition = floating.middlewareData.arrow;

  return createPortal(<div
    className={styles.featureTip}
    ref={floating.refs.setFloating}
    style={floating.floatingStyles}
    {...otherProps}
  >
    <div
      className={styles.beak}
      ref={beakRef}
      style={{ left: beakPosition?.x, top: beakPosition?.y, [beakSide]: -BEAK_OVERHANG }}
    />

    <div className={styles.surface}>{children}</div>
  </div>, container);
};

const FeatureTip = ({
  container,
  doneButtonLabel,
  hasPointer = true,
  labels,
  onClose,
  onDone,
  placement = 'right',
  show,
  steps,
  target,
}) => {
  const titleId = useId();

  const [stepIndex, setStepIndex] = useState(0);

  const step = steps[stepIndex];

  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
    }
  };

  if (!show || !step || (hasPointer && !target)) {
    return null;
  }

  const card = <Card
    doneButtonLabel={doneButtonLabel}
    labels={{ ...DEFAULT_LABELS, ...labels }}
    onBack={() => setStepIndex(stepIndex - 1)}
    onClose={onClose}
    onDone={onDone ?? onClose}
    onNext={() => setStepIndex(stepIndex + 1)}
    step={step}
    stepCount={steps.length}
    stepIndex={stepIndex}
    titleId={titleId}
  />;

  const dialogProps = { 'aria-labelledby': titleId, onKeyDown, role: 'dialog' };
  const portalContainer = container ?? document.body;

  if (hasPointer) {
    return <FloatingTip
      container={portalContainer}
      data-testid="featureTip-pointer"
      placement={placement}
      target={target}
      {...dialogProps}
    >
      {card}
    </FloatingTip>;
  }

  return createPortal(<div
    className={`${styles.featureTip} ${styles.centered}`}
    data-testid="featureTip-box"
    {...dialogProps}
  >
    <div className={styles.surface}>{card}</div>
  </div>, portalContainer);
};

export default FeatureTip;

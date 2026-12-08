import { CloseIcon, TipIcon } from './icons.jsx';

import styles from './Card.module.css';

// A step shows an image, or any element in the image's place such as an
// animation. With onMediaClick it becomes a button that leads to the feature.
const renderMedia = (step) => {
  const media = step.media
    ?? (!!step.image && <img alt={step.image.alt ?? ''} className={styles.image} src={step.image.src} />);

  if (!media) return null;

  if (step.onMediaClick) {
    return <button aria-label={step.mediaLabel} className={styles.mediaButton} onClick={step.onMediaClick} type="button">
      {media}
    </button>;
  }

  return step.media ? <div className={styles.media}>{media}</div> : media;
};

export const DEFAULT_LABELS = {
  back: 'Back',
  close: 'Close',
  dismiss: 'Dismiss tip',
  next: 'Next',
  stepCount: (current, total) => `${current} of ${total}`,
};

const Card = ({ doneButtonLabel, labels, onBack, onClose, onDone, onNext, step, stepCount, stepIndex, titleId }) => {
  const isLastStep = stepIndex === stepCount - 1;
  const isBadgeInline = step.badgePlacement === 'inline';

  const badge = !!step.badge && <span className={styles.badge}>{step.badge}</span>;

  return <div className={styles.card}>
    <div className={styles.header}>
      <div className={styles.headings}>
        {!isBadgeInline && badge}

        <div className={styles.titleRow}>
          <TipIcon aria-hidden="true" className={styles.tipIcon} />

          <h2 className={styles.title} id={titleId}>{step.title}</h2>

          {isBadgeInline && badge}
        </div>
      </div>

      <button aria-label={labels.dismiss} className={styles.dismissButton} onClick={onClose} type="button">
        <CloseIcon aria-hidden="true" />
      </button>
    </div>

    <div className={styles.content}>
      {renderMedia(step)}

      <p className={styles.body}>{step.body}</p>

      <div className={styles.footer}>
        {stepCount > 1 && <span className={styles.stepCount}>{labels.stepCount(stepIndex + 1, stepCount)}</span>}

        {stepIndex > 0 && <button className={styles.backButton} onClick={onBack} type="button">
          {labels.back}
        </button>}

        <button className={styles.primaryButton} onClick={isLastStep ? onDone : onNext} type="button">
          {isLastStep ? doneButtonLabel ?? labels.close : labels.next}
        </button>
      </div>
    </div>
  </div>;
};

export default Card;

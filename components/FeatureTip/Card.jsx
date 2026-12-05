import { CloseIcon, TipIcon } from './icons.jsx';

import styles from './Card.module.css';

export const DEFAULT_LABELS = {
  back: 'Back',
  close: 'Close',
  dismiss: 'Dismiss tip',
  next: 'Next',
  stepCount: (current, total) => `${current} of ${total}`,
};

const Card = ({ doneButtonLabel, labels, onBack, onClose, onDone, onNext, step, stepCount, stepIndex, titleId }) => {
  const isLastStep = stepIndex === stepCount - 1;

  return <div className={styles.card}>
    <div className={styles.header}>
      <div className={styles.headings}>
        {!!step.badge && <span className={styles.badge}>{step.badge}</span>}

        <div className={styles.titleRow}>
          <TipIcon aria-hidden="true" className={styles.tipIcon} />

          <h2 className={styles.title} id={titleId}>{step.title}</h2>
        </div>
      </div>

      <button aria-label={labels.dismiss} className={styles.dismissButton} onClick={onClose} type="button">
        <CloseIcon aria-hidden="true" />
      </button>
    </div>

    <div className={styles.content}>
      {!!step.image && <img alt={step.image.alt ?? ''} className={styles.image} src={step.image.src} />}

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

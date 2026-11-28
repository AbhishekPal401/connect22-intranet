import * as React from 'react';
import type { IStoryDraft } from '../../../../models/IHomepageModels';
import { assetMap } from '../../../../assets/assetMap';
import styles from './SubmitStoryModal.module.scss';

export interface ISubmitStoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (draft: IStoryDraft) => Promise<void>;
}

const descriptionLimit = 2000;

export default function SubmitStoryModal(props: ISubmitStoryModalProps): React.ReactElement {
  const { isOpen, onClose, onSubmit } = props;
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const titleRef = React.useRef<HTMLInputElement>(null);
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [errorMessage, setErrorMessage] = React.useState('');

  React.useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : undefined;
    titleRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusableElements = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), a[href]'
          )
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  React.useEffect(() => {
    if (isOpen) {
      setTitle('');
      setDescription('');
      setStatus('idle');
      setErrorMessage('');
    }
  }, [isOpen]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setErrorMessage('Enter a title for your story.');
      titleRef.current?.focus();
      return;
    }

    setErrorMessage('');
    setStatus('submitting');
    try {
      await onSubmit({ title: cleanTitle, description: description.trim() });
      setStatus('submitted');
    } catch (error: unknown) {
      setStatus('idle');
      setErrorMessage(error instanceof Error ? error.message : 'Your story could not be submitted. Please try again.');
    }
  };

  if (!isOpen) {
    return <></>;
  }

  return (
    <div
      className={styles.backdrop}
      onMouseDown={event => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="submit-story-title"
        ref={dialogRef}
      >
        <header className={styles.dialogHeader}>
          <h2 className={styles.heading} id="submit-story-title">Submit a Story</h2>
          <button className={styles.closeButton} type="button" onClick={onClose} aria-label="Close dialog">
            <img src={assetMap.closeIcon} alt="" aria-hidden="true" />
          </button>
        </header>
        {status === 'submitted' ? (
          <div className={styles.successMessage} role="status">
            <strong>Story submitted successfully.</strong>
            <button className={styles.submitButton} type="button" onClick={onClose}>Done</button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.fields}>
              <label className={styles.fieldLabel} htmlFor="story-title">
                Title
                <input
                  className={styles.titleInput}
                  id="story-title"
                  name="title"
                  type="text"
                  maxLength={120}
                  placeholder="Enter"
                  value={title}
                  onChange={event => setTitle(event.currentTarget.value)}
                  disabled={status === 'submitting'}
                  ref={titleRef}
                  required
                />
              </label>
              <label className={styles.fieldLabel} htmlFor="story-description">
                Description
                <textarea
                  className={styles.descriptionInput}
                  id="story-description"
                  name="description"
                  maxLength={descriptionLimit}
                  placeholder="Add description (2000 characters max.)"
                  value={description}
                  onChange={event => setDescription(event.currentTarget.value)}
                  disabled={status === 'submitting'}
                />
                <span className={styles.characterCount} aria-live="polite">
                  {description.length}/{descriptionLimit}
                </span>
              </label>
            </div>
            <div className={styles.formFooter}>
              {errorMessage && <p className={styles.errorMessage} role="alert">{errorMessage}</p>}
              <button className={styles.submitButton} type="submit" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Submitting…' : 'Submit'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

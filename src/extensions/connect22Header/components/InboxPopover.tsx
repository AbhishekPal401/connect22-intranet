import * as React from 'react';
import type { INotification } from '../../../models/IHomepageModels';
import { assetMap } from '../../../assets/assetMap';
import styles from './InboxPopover.module.scss';

export interface IInboxPopoverProps {
  items: INotification[];
  unreadCount: number;
  isOpen: boolean;
  utilityButtonClassName: string;
  onToggle: () => void;
  onClose: () => void;
  onMarkAllAsRead: () => void;
}

const notificationIcons: { [key: string]: string } = {
  'leave-request-approved': assetMap.documentText,
  'planned-system-maintenance': assetMap.settings,
  'sc-employee-recognition-q1': assetMap.clock,
  'birthdays-this-week': assetMap.avatar
};

export default function InboxPopover(props: IInboxPopoverProps): React.ReactElement {
  const {
    items,
    unreadCount,
    isOpen,
    utilityButtonClassName,
    onToggle,
    onClose,
    onMarkAllAsRead
  } = props;
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handlePointerDown = (event: MouseEvent): void => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        onClose();
      }
    };
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        className={`${styles.trigger} ${utilityButtonClassName}`}
        type="button"
        aria-label={unreadCount > 0 ? `Open inbox, ${unreadCount} unread` : 'Open inbox'}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <img src={assetMap.notificationBell} alt="" aria-hidden="true" />
        {unreadCount > 0 && <span className={styles.unreadBadge} aria-hidden="true">{unreadCount}</span>}
      </button>
      {isOpen && (
        <section className={styles.popover} role="dialog" aria-label="Inbox">
          <header className={styles.popoverHeader}>
            <h2 className={styles.heading}>Inbox</h2>
            <button
              className={styles.markReadButton}
              type="button"
              onClick={onMarkAllAsRead}
              disabled={unreadCount === 0}
            >
              Mark all as read
            </button>
          </header>
          <div className={styles.notificationList}>
            {items.map(item => (
              <article
                className={`${styles.notificationCard} ${item.unread ? styles.unread : ''}`}
                key={item.id}
              >
                <span className={styles.notificationIcon} aria-hidden="true">
                  <img src={notificationIcons[item.id] || assetMap.notificationBell} alt="" />
                </span>
                <div className={styles.notificationContent}>
                  <div className={styles.titleRow}>
                    <h3 className={styles.notificationTitle}>{item.title}</h3>
                    {item.unread && <span className={styles.unreadDot} aria-label="Unread" />}
                  </div>
                  <p className={styles.message}>{item.message}</p>
                  {item.actions.length > 0 && (
                    <div className={styles.actions}>
                      {item.actions.map(action => action.href ? (
                        <a
                          className={action.type === 'navigate' ? styles.primaryAction : styles.secondaryAction}
                          href={action.href}
                          key={action.label}
                        >
                          {action.label}
                        </a>
                      ) : (
                        <button className={styles.secondaryAction} type="button" key={action.label}>
                          {action.label}
                        </button>
                      ))}
                    </div>
                  )}
                  <time className={styles.timestamp}>{item.timestamp}</time>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

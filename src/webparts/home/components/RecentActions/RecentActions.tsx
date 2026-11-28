import * as React from 'react';
import type { IRecentAction } from '../../../../models/IHomepageModels';
import { assetMap } from '../../../../assets/assetMap';
import styles from './RecentActions.module.scss';

export interface IRecentActionsProps {
  actions: IRecentAction[];
  onSubmitStory: () => void;
}

const iconBadgeClasses: { [key: string]: string } = {
  'corporate-rates': styles.saleBadge,
  'quality-management-system': styles.globeBadge,
  'raise-it-ticket': styles.computerBadge,
  'leave-request': styles.calendarBadge,
  'business-travel-request': styles.suitcaseBadge,
  'story-article': styles.penBadge
};

function ActionIcon(props: { action: IRecentAction }): React.ReactElement {
  const { action } = props;

  if (action.id === 'corporate-rates') {
    return <img src={assetMap.saleIcon} alt="" aria-hidden="true" />;
  }
  if (action.id === 'raise-it-ticket') {
    return <img src={assetMap.monitorIcon} alt="" aria-hidden="true" />;
  }
  if (action.id === 'business-travel-request') {
    return <img src={assetMap.suitcaseIcon} alt="" aria-hidden="true" />;
  }
  if (action.id === 'quality-management-system') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3.5 12h17M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3Z" />
      </svg>
    );
  }
  if (action.id === 'leave-request') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="16" height="14" rx="2" />
        <path d="M8 3v6m8-6v6M4 10h16m-12 4h3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m14.5 5.5 4 4M4 20l4.2-1 10.7-10.7a2.1 2.1 0 0 0-3-3L5.2 16 4 20Z" />
      <path d="M4 20h16" />
    </svg>
  );
}

function ActionContents(props: { action: IRecentAction }): React.ReactElement {
  const { action } = props;
  const iconClassName = `${styles.iconBadge} ${iconBadgeClasses[action.id] || styles.defaultBadge}`;

  return (
    <>
      <span className={styles.category}>{action.title}</span>
      <span className={styles.actionContent}>
        <span className={iconClassName}>
          <ActionIcon action={action} />
        </span>
        <span className={styles.actionTitle}>{action.description}</span>
        <span className={styles.summary}>{action.summary}</span>
      </span>
    </>
  );
}

export default function RecentActions(props: IRecentActionsProps): React.ReactElement {
  const { actions, onSubmitStory } = props;

  return (
    <section className={styles.root} aria-labelledby="recent-actions-heading">
      <h2 className={styles.sectionHeading} id="recent-actions-heading">Recent Actions</h2>
      <div className={styles.actionGrid}>
        {actions.map(action => action.id === 'story-article' ? (
          <button
            className={styles.actionCard}
            type="button"
            onClick={onSubmitStory}
            key={action.id}
          >
            <ActionContents action={action} />
          </button>
        ) : (
          <a className={styles.actionCard} href={action.href} key={action.id}>
            <ActionContents action={action} />
          </a>
        ))}
      </div>
    </section>
  );
}

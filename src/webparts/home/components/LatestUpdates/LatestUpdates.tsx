import * as React from 'react';
import type { ILatestUpdate } from '../../../../models/IHomepageModels';
import { assetMap } from '../../../../assets/assetMap';
import styles from './LatestUpdates.module.scss';

export interface ILatestUpdatesProps {
  updates: ILatestUpdate[];
}

const updateImages: { [key: string]: string } = {
  'amir-cup-final-2026': assetMap.amirCupPhoto,
  'fifa-intercontinental-cup-2025': assetMap.fifaCupPhoto,
  'work-from-office': assetMap.workFromOfficePhoto
};

export default function LatestUpdates(props: ILatestUpdatesProps): React.ReactElement {
  const { updates } = props;

  return (
    <section className={styles.root} aria-labelledby="latest-updates-heading">
      <h2 className={styles.sectionHeading} id="latest-updates-heading">Latest Updates</h2>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <p className={styles.subtitle}>News, Information &amp; Announcements</p>
        </div>
        <div className={styles.contentWrapper}>
          <div className={styles.updateList}>
            {updates.map(update => (
              <article className={styles.updateItem} key={update.id}>
                <img
                  className={styles.thumbnail}
                  src={updateImages[update.id] || assetMap.workFromOfficePhoto}
                  alt={update.imageAlt}
                />
                <div className={styles.updateCopy}>
                  <h3 className={styles.title} title={update.title}>{update.title}</h3>
                  <p className={styles.excerpt}>{update.excerpt}</p>
                  <time className={styles.date}>{update.date}</time>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import * as React from 'react';
import type { ISpotlight } from '../../../../models/IHomepageModels';
import { assetMap } from '../../../../assets/assetMap';
import styles from './SpotlightCard.module.scss';

export interface ISpotlightCardProps {
  spotlight: ISpotlight;
}

export default function SpotlightCard(props: ISpotlightCardProps): React.ReactElement {
  const { spotlight } = props;

  return (
    <section className={styles.root} aria-labelledby="spotlight-heading">
      <h2 className={styles.sectionHeading} id="spotlight-heading">Spotlight On</h2>
      <article className={styles.card}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{spotlight.eyebrow}</p>
          <p className={styles.subtitle}>{spotlight.subtitle}</p>
          <h3 className={styles.headline}>{spotlight.headline}</h3>
          <a className={styles.readMore} href={spotlight.href}>{spotlight.ctaLabel}</a>
        </div>
        <img
          className={styles.portrait}
          src={assetMap.qatarPhoto}
          alt={spotlight.imageAlt}
        />
        <div className={styles.personCaption}>
          <strong>{spotlight.personName}</strong>
          <span>{spotlight.personRole}</span>
        </div>
      </article>
    </section>
  );
}

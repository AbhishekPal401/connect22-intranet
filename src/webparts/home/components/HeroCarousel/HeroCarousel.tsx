import * as React from 'react';
import type { IHeroSlide } from '../../../../models/IHomepageModels';
import { assetMap } from '../../../../assets/assetMap';
import styles from './HeroCarousel.module.scss';

export interface IHeroCarouselProps {
  slides: IHeroSlide[];
}

export default function HeroCarousel(props: IHeroCarouselProps): React.ReactElement {
  const { slides } = props;
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeSlide = slides[activeIndex];
  const imageSource = activeSlide ? assetMap.heroSlideImages[activeSlide.id] : undefined;

  if (!activeSlide) {
    return <section className={styles.emptyState} aria-label="Featured stories" />;
  }

  return (
    <section className={styles.root} aria-label="Featured stories">
      {imageSource ? (
        <img className={styles.slideImage} src={imageSource} alt={activeSlide.imageAlt} />
      ) : (
        <div className={styles.fallbackArtwork} role="img" aria-label={activeSlide.imageAlt} />
      )}
      <img className={styles.brandMark} src={assetMap.supremeLogo} alt="Supreme Committee" />
      <div className={styles.pagination} role="group" aria-label="Choose a featured story">
        {slides.map((slide, index) => (
          <button
            className={`${styles.paginationDot} ${index === activeIndex ? styles.activeDot : ''}`}
            type="button"
            aria-label={`Show ${slide.title}`}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
            key={slide.id}
          />
        ))}
      </div>
      <div className={styles.scrim} />
      <h2 className={styles.title}>{activeSlide.title}</h2>
    </section>
  );
}

import * as React from 'react';
import type { IHeroSlide } from '../../../../models/IHomepageModels';
import { assetMap } from '../../../../assets/assetMap';
import styles from './HeroCarousel.module.scss';

export interface IHeroCarouselProps {
  slides: IHeroSlide[];
}

interface IHeroSlideContentProps {
  slide: IHeroSlide;
  animationClassName: string;
  isOutgoing?: boolean;
}

function HeroSlideContent(props: IHeroSlideContentProps): React.ReactElement {
  const { slide, animationClassName, isOutgoing = false } = props;
  const quote = slide.variant === 'quote' ? slide.quote : undefined;
  const imageSource = assetMap.heroSlideImages[slide.id];

  if (slide.variant === 'quote' && !quote) {
    throw new Error(`Hero slide "${slide.id}" is marked as a quote but has no quote content.`);
  }

  return (
    <article
      className={`${styles.slide} ${quote ? styles.quoteRoot : ''} ${animationClassName}`}
      aria-hidden={isOutgoing}
    >
      {quote ? (
        <>
          <span className={styles.quoteMark} aria-hidden="true">“</span>
          <div className={styles.quoteCopy}>
            {quote.paragraphs.map((paragraph, index) => (
              <p className={styles.quoteParagraph} key={`${slide.id}-${index}`}>
                {paragraph}
              </p>
            ))}
          </div>
          <div className={styles.attribution}>
            <span className={styles.attributionAccent} aria-hidden="true" />
            {quote.honorific && <span className={styles.honorific}>{quote.honorific}</span>}
            <strong className={styles.attributionName}>{quote.name}</strong>
            <span className={styles.attributionRole}>{quote.role}</span>
          </div>
          <img
            className={styles.quotePortrait}
            src={assetMap.qatarQuotePortrait}
            alt={isOutgoing ? '' : slide.imageAlt}
          />
        </>
      ) : (
        <>
          {imageSource ? (
            <img className={styles.slideImage} src={imageSource} alt={isOutgoing ? '' : slide.imageAlt} />
          ) : (
            <div
              className={styles.fallbackArtwork}
              role="img"
              aria-label={isOutgoing ? undefined : slide.imageAlt}
            />
          )}
          <img
            className={styles.brandMark}
            src={assetMap.supremeLogo}
            alt={isOutgoing ? '' : 'Supreme Committee'}
            aria-hidden={isOutgoing}
          />
          <div className={styles.scrim} />
          <h2 className={styles.title}>{slide.title}</h2>
        </>
      )}
    </article>
  );
}

export default function HeroCarousel(props: IHeroCarouselProps): React.ReactElement {
  const { slides } = props;
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [outgoingIndex, setOutgoingIndex] = React.useState<number | undefined>();
  const activeIndexRef = React.useRef(0);
  const transitionTimerRef = React.useRef<number | undefined>(undefined);
  const activeSlide = slides[activeIndex];

  const changeSlide = React.useCallback((nextIndex: number): void => {
    if (nextIndex === activeIndexRef.current) {
      return;
    }

    window.clearTimeout(transitionTimerRef.current);
    setOutgoingIndex(activeIndexRef.current);
    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);
    transitionTimerRef.current = window.setTimeout(() => setOutgoingIndex(undefined), 650);
  }, []);

  React.useEffect(() => {
    if (slides.length < 2) {
      return;
    }

    const timerId = window.setInterval(() => {
      changeSlide((activeIndexRef.current + 1) % slides.length);
    }, 2000);

    return () => {
      window.clearInterval(timerId);
      window.clearTimeout(transitionTimerRef.current);
    };
  }, [changeSlide, slides.length]);

  if (!activeSlide) {
    return <section className={styles.emptyState} aria-label="Featured stories" />;
  }

  return (
    <section className={styles.root} aria-label="Featured stories">
      {outgoingIndex !== undefined && (
        <HeroSlideContent
          key={`outgoing-${slides[outgoingIndex].id}`}
          slide={slides[outgoingIndex]}
          animationClassName={styles.slideOutgoing}
          isOutgoing
        />
      )}
      <HeroSlideContent
        key={`incoming-${activeSlide.id}`}
        slide={activeSlide}
        animationClassName={styles.slideIncoming}
      />
      <div className={styles.pagination} role="group" aria-label="Choose a featured story">
        {slides.map((slide, index) => (
          <button
            className={`${styles.paginationDot} ${index === activeIndex ? styles.activeDot : ''}`}
            type="button"
            aria-label={`Show ${slide.title}`}
            aria-pressed={index === activeIndex}
            onClick={() => changeSlide(index)}
            key={slide.id}
          />
        ))}
      </div>
    </section>
  );
}

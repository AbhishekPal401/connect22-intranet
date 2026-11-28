import * as React from 'react';
import type { ISpotlight, ISpotlightSlides } from '../../../../models/IHomepageModels';
import { assetMap } from '../../../../assets/assetMap';
import styles from './SpotlightCard.module.scss';

export interface ISpotlightCardProps {
  slides: ISpotlightSlides;
}

interface ISpotlightSlideProps {
  slide: ISpotlight;
  animationClassName: string;
  isOutgoing?: boolean;
}

function SpotlightSlide(props: ISpotlightSlideProps): React.ReactElement {
  const { slide, animationClassName, isOutgoing = false } = props;
  const isEmployeeSlide = slide.type === 'employeeOfMonth';

  return (
    <article
      className={`${styles.card} ${isEmployeeSlide ? styles.employeeCard : ''} ${animationClassName}`}
      aria-hidden={isOutgoing}
      aria-live={isOutgoing ? undefined : 'polite'}
    >
      {slide.type === 'todayChat' ? (
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{slide.eyebrow}</p>
          <p className={styles.subtitle}>{slide.subtitle}</p>
          <h3 className={styles.headline}>{slide.headline}</h3>
          <a
            className={styles.readMore}
            href={slide.href}
            tabIndex={isOutgoing ? -1 : undefined}
          >
            {slide.ctaLabel}
          </a>
        </div>
      ) : (
        <p className={styles.employeeEyebrow}>{slide.eyebrow}</p>
      )}
      <img
        className={`${styles.portrait} ${isEmployeeSlide ? styles.employeePortrait : ''}`}
        src={slide.imageAsset === 'qatarPhoto'
          ? assetMap.gianniInfantinoPhoto
          : assetMap.employeeOfMonthPortrait}
        alt={slide.imageAlt}
      />
      {slide.type === 'todayChat' ? (
        <div className={styles.personCaption}>
          <strong>{slide.personName}</strong>
          <span>{slide.personRole}</span>
        </div>
      ) : (
        <div className={styles.employeeCaption}>
          <strong>{slide.personName}</strong>
          <span>{slide.personRole}</span>
          <span>{slide.department}</span>
        </div>
      )}
    </article>
  );
}

export default function SpotlightCard(props: ISpotlightCardProps): React.ReactElement {
  const { slides } = props;
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [outgoingIndex, setOutgoingIndex] = React.useState<number | undefined>();
  const activeIndexRef = React.useRef(0);

  React.useEffect(() => {
    let outgoingTimerId = 0;
    const timerId = window.setInterval(() => {
      const currentIndex = activeIndexRef.current;
      const nextIndex = (currentIndex + 1) % slides.length;
      activeIndexRef.current = nextIndex;
      setOutgoingIndex(currentIndex);
      setActiveIndex(nextIndex);
      window.clearTimeout(outgoingTimerId);
      outgoingTimerId = window.setTimeout(() => setOutgoingIndex(undefined), 650);
    }, 2000);

    return () => {
      window.clearInterval(timerId);
      window.clearTimeout(outgoingTimerId);
    };
  }, [slides.length]);

  const activeSlide = slides[activeIndex];

  return (
    <section className={styles.root} aria-labelledby="spotlight-heading">
      <h2 className={styles.sectionHeading} id="spotlight-heading">Spotlight On</h2>
      <div className={styles.viewport}>
        {outgoingIndex !== undefined && (
          <SpotlightSlide
            key={`outgoing-${slides[outgoingIndex].id}`}
            slide={slides[outgoingIndex]}
            animationClassName={styles.slideOutgoing}
            isOutgoing
          />
        )}
        <SpotlightSlide
          key={`incoming-${activeSlide.id}`}
          slide={activeSlide}
          animationClassName={styles.slideIncoming}
        />
      </div>
    </section>
  );
}

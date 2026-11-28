import * as React from 'react';
import type { IHomepageWidgets } from '../../../../models/IHomepageModels';
import { assetMap } from '../../../../assets/assetMap';
import styles from './GreetingBar.module.scss';

export interface IGreetingBarProps {
  userName: string;
  widgets: IHomepageWidgets;
}

export default function GreetingBar(props: IGreetingBarProps): React.ReactElement {
  const { userName, widgets } = props;
  const { attendance, weather, prayerClock } = widgets;
  const progress = Math.min(100, Math.max(0, attendance.progressPercentage));

  return (
    <section className={styles.root} aria-label="Welcome and status">
      <div className={styles.greeting}>
        <span className={styles.welcome}>Welcome,</span>
        <h1 className={styles.userName}>{userName} <span aria-hidden="true">👋</span></h1>
      </div>

      <div className={styles.widgetRow}>
        <article className={`${styles.widgetCard} ${styles.attendanceCard}`}>
          <div className={styles.attendanceHeading}>
            <img src={assetMap.attendanceClock} alt="" aria-hidden="true" />
            <span>Time in: <strong>{attendance.timeIn}</strong></span>
          </div>
          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-label="Attendance progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <span className={styles.progressValue} style={{ width: `${progress}%` }} />
          </div>
          <p className={styles.timeRemaining}>Time remaining: <strong>{attendance.timeRemaining}</strong></p>
        </article>

        <article className={`${styles.widgetCard} ${styles.weatherCard}`}>
          <div className={styles.weatherDetails}>
            <span className={styles.widgetDate}>{weather.date}</span>
            <span className={styles.widgetDescription}>{weather.condition}</span>
            <strong className={styles.temperature}>{weather.temperature}</strong>
          </div>
          <img className={styles.weatherIcon} src={assetMap.weatherIcon} alt={weather.condition} />
        </article>

        <article className={`${styles.widgetCard} ${styles.prayerCard}`}>
          <div className={styles.prayerDetails}>
            <span className={styles.widgetDate}>{prayerClock.prayerName}: {prayerClock.prayerTime}</span>
            <span className={styles.widgetDescription}>{prayerClock.location}</span>
            <strong className={styles.currentTime}>{prayerClock.currentTime}</strong>
          </div>
          <img className={styles.clockFace} src={assetMap.clock} alt="Analog clock" />
        </article>
      </div>
    </section>
  );
}

import * as React from 'react';
import type { IUpcomingEvents } from '../../../../models/IHomepageModels';
import { assetMap } from '../../../../assets/assetMap';
import styles from './UpcomingEvents.module.scss';

export interface IUpcomingEventsProps {
  calendar: IUpcomingEvents;
}

export default function UpcomingEvents(props: IUpcomingEventsProps): React.ReactElement {
  const { calendar } = props;
  const initialDay = calendar.days.find(day => day.selected)?.day || calendar.days[0]?.day;
  const [selectedDay, setSelectedDay] = React.useState<number | undefined>(initialDay);

  return (
    <section className={styles.root} aria-labelledby="upcoming-events-heading">
      <h2 className={styles.sectionHeading} id="upcoming-events-heading">Upcoming Events</h2>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <span className={styles.calendarLabel}>Calendar</span>
        </div>
        <div className={styles.contentWrapper}>
          <div className={styles.monthRow}>
            <h3 className={styles.month}>{calendar.month}</h3>
            <div className={styles.monthControls} aria-hidden="true">
              <span className={styles.previousMonth}>&lt;</span>
              <span className={styles.nextMonth}>&gt;</span>
            </div>
          </div>
          <div className={styles.daySelector} role="group" aria-label="Select event day">
            {calendar.days.map(day => (
              <button
                className={`${styles.dayButton} ${selectedDay === day.day ? styles.selectedDay : ''}`}
                type="button"
                aria-pressed={selectedDay === day.day}
                onClick={() => setSelectedDay(day.day)}
                key={day.day}
              >
                <span className={styles.weekday}>{day.weekday}</span>
                <span className={styles.dayNumber}>{day.day}</span>
              </button>
            ))}
          </div>
          <div className={styles.eventList}>
            {calendar.events.map(event => (
              <article className={styles.eventCard} key={event.id}>
                <h4 className={styles.eventTitle}>{event.title}</h4>
                <p className={styles.eventTime}>
                  <img src={assetMap.eventClock} alt="" aria-hidden="true" />
                  <span>{event.time}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import * as React from 'react';
import type { IHomepageWidgets, IPrayerClockWidget } from '../../../../models/IHomepageModels';
import { assetMap } from '../../../../assets/assetMap';
import styles from './GreetingBar.module.scss';

export interface IGreetingBarProps {
  userName: string;
  widgets: IHomepageWidgets;
}

type PrayerName = 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';

const prayerNames: PrayerName[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

interface IPrayerTime {
  name: PrayerName;
  time: string;
  timestamp: number;
}

interface IPrayerDay {
  dateKey: string;
  prayers: IPrayerTime[];
}

interface IPrayerDate {
  dateKey: string;
  apiDate: string;
}

interface IClockParts {
  hour: number;
  minute: number;
  second: number;
  timestamp: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function padTwoDigits(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

function getPrayerDate(date: Date, timeZone: string): IPrayerDate {
  const formattedDate = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date);
  const dateParts = formattedDate.split('/');
  if (dateParts.length !== 3) {
    throw new Error('The browser could not determine the date for the selected time zone.');
  }
  const [day, month, year] = dateParts;

  return {
    dateKey: `${year}-${month}-${day}`,
    apiDate: `${day}-${month}-${year}`
  };
}

function addDays(dateKey: string, days: number): IPrayerDate {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  const nextYear = String(date.getUTCFullYear());
  const nextMonth = padTwoDigits(date.getUTCMonth() + 1);
  const nextDay = padTwoDigits(date.getUTCDate());

  return {
    dateKey: `${nextYear}-${nextMonth}-${nextDay}`,
    apiDate: `${nextDay}-${nextMonth}-${nextYear}`
  };
}

function getWallClockTimestamp(dateKey: string, time: string): number {
  const [year, month, day] = dateKey.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  return Date.UTC(year, month - 1, day, hour, minute);
}

function getClockParts(date: Date, timeZone: string): IClockParts {
  const formattedDate = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date);
  const formattedTime = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(date);
  const dateParts = formattedDate.split('/');
  const timeParts = formattedTime.split(':');
  if (dateParts.length !== 3 || timeParts.length !== 3) {
    throw new Error('The browser could not determine the current time for the selected time zone.');
  }
  const [day, month, year] = dateParts.map(Number);
  const rawHour = Number(timeParts[0]);
  const hour = rawHour % 24;
  const minute = Number(timeParts[1]);
  const second = Number(timeParts[2]);

  return {
    hour,
    minute,
    second,
    timestamp: Date.UTC(year, month - 1, day, hour, minute, second)
  };
}

function formatClockTime(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit'
  }).format(date);
}

function formatPrayerTime(time: string): string {
  const [hour, minute] = time.split(':').map(Number);
  const suffix = hour >= 12 ? 'PM' : 'AM';
  return `${hour % 12 || 12}:${padTwoDigits(minute)} ${suffix}`;
}

function parsePrayerTimes(payload: unknown, dateKey: string): IPrayerDay {
  if (!isRecord(payload) || payload.code !== 200 || !isRecord(payload.data)) {
    throw new Error('The prayer time service returned an invalid response.');
  }
  const timings = payload.data.timings;
  if (!isRecord(timings)) {
    throw new Error('The prayer time service response did not contain prayer times.');
  }

  const prayers = prayerNames.map(name => {
    const rawTime = timings[name];
    const match = typeof rawTime === 'string' ? /^(\d{1,2}):(\d{2})/.exec(rawTime) : null;
    if (!match) {
      throw new Error(`The prayer time service returned an invalid ${name} time.`);
    }

    const hour = Number(match[1]);
    const minute = Number(match[2]);
    if (hour > 23 || minute > 59) {
      throw new Error(`The prayer time service returned an invalid ${name} time.`);
    }

    const time = `${padTwoDigits(hour)}:${padTwoDigits(minute)}`;
    return { name, time, timestamp: getWallClockTimestamp(dateKey, time) };
  });

  return { dateKey, prayers };
}

async function fetchPrayerTimes(
  date: IPrayerDate,
  config: IPrayerClockWidget,
  signal: AbortSignal
): Promise<IPrayerDay> {
  const url = new URL(`https://api.aladhan.com/v1/timingsByCity/${date.apiDate}`);
  url.searchParams.set('city', config.city);
  url.searchParams.set('country', config.country);
  url.searchParams.set('method', String(config.calculationMethod));

  const response = await fetch(url.toString(), { signal });
  if (!response.ok) {
    throw new Error(`The prayer time service returned HTTP ${response.status}.`);
  }
  return parsePrayerTimes(await response.json(), date.dateKey);
}

function findNextPrayer(days: IPrayerDay[], now: number): IPrayerTime | undefined {
  const upcoming: IPrayerTime[] = [];
  days.forEach(day => {
    day.prayers.forEach(prayer => {
      if (prayer.timestamp >= now) {
        upcoming.push(prayer);
      }
    });
  });
  upcoming.sort((first, second) => first.timestamp - second.timestamp);
  return upcoming[0];
}

function AnalogClock(props: { parts: IClockParts; label: string }): React.ReactElement {
  const { parts, label } = props;
  const hourAngle = ((parts.hour % 12) + parts.minute / 60 + parts.second / 3600) * 30;
  const minuteAngle = (parts.minute + parts.second / 60) * 6;
  const secondAngle = parts.second * 6;

  return (
    <svg
      className={styles.clockFace}
      viewBox="0 0 48 48"
      role="img"
      aria-label={`Analog clock showing ${label}`}
    >
      <circle className={styles.clockDial} cx="24" cy="24" r="22.5" />
      {Array.from({ length: 12 }, (_, index) => (
        <g transform={`rotate(${index * 30} 24 24)`} key={index}>
          <line className={styles.clockTick} x1="24" y1="3.5" x2="24" y2="6.5" />
        </g>
      ))}
      <line
        className={styles.hourHand}
        x1="24"
        y1="24"
        x2="24"
        y2="15"
        transform={`rotate(${hourAngle} 24 24)`}
      />
      <line
        className={styles.minuteHand}
        x1="24"
        y1="24"
        x2="24"
        y2="8.5"
        transform={`rotate(${minuteAngle} 24 24)`}
      />
      <line
        className={styles.secondHand}
        x1="24"
        y1="27"
        x2="24"
        y2="6.5"
        transform={`rotate(${secondAngle} 24 24)`}
      />
      <circle className={styles.clockCenter} cx="24" cy="24" r="1.5" />
    </svg>
  );
}

export default function GreetingBar(props: IGreetingBarProps): React.ReactElement {
  const { userName, widgets } = props;
  const { attendance, weather, prayerClock } = widgets;
  const [now, setNow] = React.useState(() => new Date());
  const [prayerDays, setPrayerDays] = React.useState<IPrayerDay[]>();
  const [prayerError, setPrayerError] = React.useState<string>();
  const [prayerLoading, setPrayerLoading] = React.useState(true);
  const progress = Math.min(100, Math.max(0, attendance.progressPercentage));
  const clockParts = getClockParts(now, prayerClock.timeZone);
  const currentTime = formatClockTime(now, prayerClock.timeZone);
  const nextPrayer = prayerDays ? findNextPrayer(prayerDays, clockParts.timestamp) : undefined;

  React.useEffect(() => {
    const timerId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timerId);
  }, []);

  React.useEffect(() => {
    let isMounted = true;
    let lastAttemptedDateKey = '';
    let lastAttemptedAt = 0;
    let activeController: AbortController | undefined;

    const loadPrayerTimes = async (): Promise<void> => {
      const today = getPrayerDate(new Date(), prayerClock.timeZone);
      const nowMs = Date.now();
      if (today.dateKey === lastAttemptedDateKey && nowMs - lastAttemptedAt < 5 * 60 * 1000) {
        return;
      }

      lastAttemptedDateKey = today.dateKey;
      lastAttemptedAt = nowMs;
      activeController?.abort();
      const controller = new AbortController();
      activeController = controller;
      setPrayerLoading(true);
      setPrayerError(undefined);

      try {
        const tomorrow = addDays(today.dateKey, 1);
        const days = await Promise.all([
          fetchPrayerTimes(today, prayerClock, controller.signal),
          fetchPrayerTimes(tomorrow, prayerClock, controller.signal)
        ]);
        if (isMounted && !controller.signal.aborted) {
          setPrayerDays(days);
        }
      } catch (error) {
        if (isMounted && !controller.signal.aborted) {
          const message = error instanceof Error ? error.message : 'Unexpected prayer time error.';
          setPrayerError(`Unable to load prayer times: ${message}`);
        }
      } finally {
        if (isMounted && !controller.signal.aborted) {
          setPrayerLoading(false);
        }
      }
    };

    const refreshPrayerTimes = (): void => {
      loadPrayerTimes().catch(error => {
        if (!isMounted) {
          return;
        }
        const message = error instanceof Error ? error.message : 'Unexpected prayer time error.';
        setPrayerLoading(false);
        setPrayerError(`Unable to load prayer times: ${message}`);
      });
    };

    refreshPrayerTimes();
    const refreshTimerId = window.setInterval(refreshPrayerTimes, 60 * 1000);

    return () => {
      isMounted = false;
      window.clearInterval(refreshTimerId);
      activeController?.abort();
    };
  }, [
    prayerClock.calculationMethod,
    prayerClock.city,
    prayerClock.country,
    prayerClock.timeZone
  ]);

  const prayerLabel = nextPrayer
    ? `Next: ${nextPrayer.name} · ${formatPrayerTime(nextPrayer.time)}`
    : prayerLoading
      ? 'Loading prayer times…'
      : 'Prayer times unavailable';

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
            <span
              className={styles.widgetDate}
              title={prayerError}
              aria-live="polite"
            >
              {prayerLabel}
            </span>
            <span className={styles.widgetDescription}>{prayerClock.location}</span>
            <strong className={styles.currentTime}>{currentTime}</strong>
            {prayerError && (
              <span className={styles.prayerError} role="status" title={prayerError}>
                Prayer times unavailable
              </span>
            )}
          </div>
          <AnalogClock parts={clockParts} label={currentTime} />
        </article>
      </div>
    </section>
  );
}

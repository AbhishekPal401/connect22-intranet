export interface INavigationItem {
  label: string;
  href: string;
}

export interface ICallToAction {
  label: string;
  href: string;
}

export interface IUserProfile {
  name: string;
  role: string;
  avatarUrl: string;
}

export interface IAppLauncherLink {
  label: string;
  href: string;
}

export interface IHomepageNavigation {
  items: INavigationItem[];
  cta: ICallToAction;
  userProfile: IUserProfile;
  appLauncherLinks: IAppLauncherLink[];
}

export interface IAttendanceWidget {
  timeIn: string;
  timeRemaining: string;
  progressPercentage: number;
}

export interface IWeatherWidget {
  date: string;
  condition: string;
  temperature: string;
}

export interface IPrayerClockWidget {
  location: string;
  city: string;
  country: string;
  timeZone: string;
  calculationMethod: number;
}

export interface IHomepageWidgets {
  attendance: IAttendanceWidget;
  weather: IWeatherWidget;
  prayerClock: IPrayerClockWidget;
}

export interface IHeroSlide {
  id: string;
  title: string;
  imageUrl?: string;
  imageAlt: string;
  variant?: 'image' | 'quote';
  quote?: IHeroQuote;
}

export interface IHeroQuote {
  paragraphs: string[];
  honorific?: string;
  name: string;
  role: string;
}

export interface ILatestUpdate {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  imageUrl: string;
  imageAlt: string;
}

export interface IEventDay {
  weekday: string;
  day: number;
  selected: boolean;
}

export interface IUpcomingEvent {
  id: string;
  title: string;
  time: string;
}

export interface IUpcomingEvents {
  month: string;
  days: IEventDay[];
  events: IUpcomingEvent[];
}

export interface IRecentAction {
  id: string;
  title: string;
  description: string;
  summary: string;
  href: string;
  icon: string;
}

export interface IStoryDraft {
  title: string;
  description: string;
}

interface ISpotlightBase {
  id: string;
  personName: string;
  personRole: string;
  imageAsset: 'qatarPhoto' | 'employeeOfMonthPortrait';
  imageAlt: string;
}

export interface ISpotlightChat extends ISpotlightBase {
  type: 'todayChat';
  eyebrow: string;
  subtitle: string;
  headline: string;
  ctaLabel: string;
  href: string;
}

export interface ISpotlightEmployeeOfMonth extends ISpotlightBase {
  type: 'employeeOfMonth';
  eyebrow: string;
  department: string;
}

export type ISpotlight = ISpotlightChat | ISpotlightEmployeeOfMonth;
export type ISpotlightSlides = [ISpotlight, ISpotlight];

export type INotificationActionType = 'navigate' | 'calendar';

export interface INotificationAction {
  label: string;
  type: INotificationActionType;
  href?: string;
}

export interface INotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  actions: INotificationAction[];
  unread: boolean;
}

export interface INotifications {
  title: string;
  items: INotification[];
}

export interface IFooterProps {
  year: number;
}

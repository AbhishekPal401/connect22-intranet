import * as React from 'react';
import type {
  IHomepageNavigation,
  INotification,
  INotifications
} from '../../../models/IHomepageModels';
import navigationData from '../../../data/navigation.mock.json';
import notificationData from '../../../data/notifications.mock.json';
import { assetMap } from '../../../assets/assetMap';
import AppLauncherMenu from './AppLauncherMenu';
import InboxPopover from './InboxPopover';
import styles from './TopHeader.module.scss';

const navigation: IHomepageNavigation = navigationData as IHomepageNavigation;
const initialNotifications: INotifications = notificationData as INotifications;

type IActiveOverlay = 'appLauncher' | 'inbox' | undefined;

export default function TopHeader(): React.ReactElement {
  const [activeOverlay, setActiveOverlay] = React.useState<IActiveOverlay>(undefined);
  const [notifications, setNotifications] = React.useState<INotification[]>(initialNotifications.items);
  const unreadCount = notifications.filter(notification => notification.unread).length;

  const toggleOverlay = (overlay: Exclude<IActiveOverlay, undefined>): void => {
    setActiveOverlay(current => current === overlay ? undefined : overlay);
  };
  const closeAppLauncher = React.useCallback((): void => {
    setActiveOverlay(current => current === 'appLauncher' ? undefined : current);
  }, []);
  const closeInbox = React.useCallback((): void => {
    setActiveOverlay(current => current === 'inbox' ? undefined : current);
  }, []);
  const markAllAsRead = React.useCallback((): void => {
    setNotifications(current => current.map(notification => ({ ...notification, unread: false })));
  }, []);

  return (
    <header className={styles.root}>
      <div className={styles.topRow}>
        <a className={styles.brand} href={navigation.items[0].href} aria-label="Connect 22 home">
          <img className={styles.logo} src={assetMap.supremeLogo} alt="Supreme Committee" />
          <span className={styles.brandDivider} aria-hidden="true" />
          <span className={styles.siteTitle}>CONNECT 22</span>
        </a>

        <label className={styles.searchBar}>
          <img src={assetMap.search} alt="" aria-hidden="true" />
          <input
            className={styles.searchInput}
            type="search"
            aria-label="Search"
            placeholder="Search for people, files and more..."
          />
          <kbd className={styles.shortcut}>⌘K</kbd>
        </label>

        <div className={styles.actions}>
          <AppLauncherMenu
            links={navigation.appLauncherLinks}
            isOpen={activeOverlay === 'appLauncher'}
            utilityButtonClassName={styles.utilityButton}
            onToggle={() => toggleOverlay('appLauncher')}
            onClose={closeAppLauncher}
          />
          <InboxPopover
            items={notifications}
            unreadCount={unreadCount}
            isOpen={activeOverlay === 'inbox'}
            utilityButtonClassName={styles.utilityButton}
            onToggle={() => toggleOverlay('inbox')}
            onClose={closeInbox}
            onMarkAllAsRead={markAllAsRead}
          />
          <button className={styles.utilityButton} type="button" aria-label="Settings">
            <img src={assetMap.settings} alt="" aria-hidden="true" />
          </button>
          <button className={styles.profileButton} type="button" aria-label="Open Abdul Moneim profile menu">
            <img className={styles.profileAvatar} src={assetMap.userAvatar} alt="" />
            <span className={styles.profileText}>
              <span className={styles.profileName}>{navigation.userProfile.name}</span>
              <span className={styles.profileRole}>{navigation.userProfile.role}</span>
            </span>
            <img className={styles.chevron} src={assetMap.chevronDown} alt="" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={styles.subNavRow}>
        <nav className={styles.nav} aria-label="Primary navigation">
          {navigation.items.map((item, index) => (
            <a
              className={`${styles.navLink} ${index === 0 ? styles.activeNavLink : ''}`}
              href={item.href}
              aria-current={index === 0 ? 'page' : undefined}
              key={item.label}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className={styles.employeeHub} href={navigation.cta.href}>
          {navigation.cta.label}
          <span aria-hidden="true">&gt;</span>
        </a>
      </div>
    </header>
  );
}

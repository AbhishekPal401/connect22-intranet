import * as React from 'react';
import type { IAppLauncherLink } from '../../../models/IHomepageModels';
import { assetMap } from '../../../assets/assetMap';
import styles from './AppLauncherMenu.module.scss';

export interface IAppLauncherMenuProps {
  links: IAppLauncherLink[];
  isOpen: boolean;
  utilityButtonClassName: string;
  onToggle: () => void;
  onClose: () => void;
}

export default function AppLauncherMenu(props: IAppLauncherMenuProps): React.ReactElement {
  const { links, isOpen, utilityButtonClassName, onToggle, onClose } = props;
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handlePointerDown = (event: MouseEvent): void => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        onClose();
      }
    };
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        className={`${styles.trigger} ${utilityButtonClassName}`}
        type="button"
        aria-label="Open app launcher"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <img src={assetMap.appLauncher} alt="" aria-hidden="true" />
      </button>
      {isOpen && (
        <div className={styles.menu} role="menu" aria-label="App launcher">
          {links.map(link => (
            <a className={styles.menuItem} href={link.href} role="menuitem" key={link.label}>
              <span>{link.label}</span>
              <span className={styles.externalArrow} aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

import * as React from 'react';
import { assetMap } from '../../../../assets/assetMap';
import type { IFooterProps } from '../../../../models/IHomepageModels';
import styles from './Footer.module.scss';

export default function Footer(props: IFooterProps): React.ReactElement {
  return (
    <footer className={styles.root}>
      <p className={styles.copyright}>
        © {props.year} Supreme Committee for Delivery and Legacy. All rights reserved
      </p>
      <nav className={styles.legalLinks} aria-label="Legal">
        <a href="/sites/connect22/SitePages/terms-and-conditions.aspx">Terms and Conditions</a>
        <span aria-hidden="true">|</span>
        <a href="/sites/connect22/SitePages/privacy-policy.aspx">Privacy Policy</a>
      </nav>
      <div className={styles.socialLinks} aria-label="Social media">
        <button className={styles.socialButton} type="button" aria-label="Facebook">
          <img src={assetMap.facebookIcon} alt="" aria-hidden="true" />
        </button>
        <button className={styles.socialButton} type="button" aria-label="Instagram">
          <img src={assetMap.instagramIcon} alt="" aria-hidden="true" />
        </button>
        <button className={styles.socialButton} type="button" aria-label="X">
          <img src={assetMap.xIcon} alt="" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}

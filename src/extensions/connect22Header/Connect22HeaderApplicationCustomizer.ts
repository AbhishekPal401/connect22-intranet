import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Log } from '@microsoft/sp-core-library';
import {
  BaseApplicationCustomizer,
  PlaceholderContent,
  PlaceholderName
} from '@microsoft/sp-application-base';
import TopHeader from './components/TopHeader';
import Footer from './components/Footer/Footer';

const LOG_SOURCE: string = 'Connect22HeaderApplicationCustomizer';
const BODY_CLASS: string = 'connect22-header-active';

export default class Connect22HeaderApplicationCustomizer
  extends BaseApplicationCustomizer<Record<string, never>> {
  private _topPlaceholder: PlaceholderContent | undefined;
  private _bottomPlaceholder: PlaceholderContent | undefined;

  public onInit(): Promise<void> {
    this.context.placeholderProvider.changedEvent.add(this, this._renderPlaceholders);
    this._renderPlaceholders();
    return Promise.resolve();
  }

  private _renderPlaceholders = (): void => {
    this._renderTopPlaceholder();
    this._renderBottomPlaceholder();
  };

  private _renderTopPlaceholder(): void {
    if (this._topPlaceholder && !document.body.contains(this._topPlaceholder.domElement)) {
      this._disposeTopPlaceholder();
    }

    if (!this._topPlaceholder) {
      this._topPlaceholder = this.context.placeholderProvider.tryCreateContent(PlaceholderName.Top);
    }

    if (!this._topPlaceholder) {
      document.body.classList.remove(BODY_CLASS);
      Log.error(LOG_SOURCE, new Error('The SharePoint top placeholder is not available.'));
      return;
    }

    document.body.classList.add(BODY_CLASS);
    ReactDom.render(React.createElement(TopHeader), this._topPlaceholder.domElement);
  }

  private _renderBottomPlaceholder(): void {
    if (this._bottomPlaceholder && !document.body.contains(this._bottomPlaceholder.domElement)) {
      this._disposeBottomPlaceholder();
    }

    if (!this._bottomPlaceholder) {
      this._bottomPlaceholder = this.context.placeholderProvider.tryCreateContent(PlaceholderName.Bottom);
    }

    if (!this._bottomPlaceholder) {
      Log.error(LOG_SOURCE, new Error('The SharePoint bottom placeholder is not available.'));
      return;
    }

    ReactDom.render(React.createElement(Footer, { year: 2026 }), this._bottomPlaceholder.domElement);
  }

  protected onDispose(): void {
    this.context.placeholderProvider.changedEvent.remove(this, this._renderPlaceholders);
    this._disposeTopPlaceholder();
    this._disposeBottomPlaceholder();
    document.body.classList.remove(BODY_CLASS);
  }

  private _disposeTopPlaceholder(): void {
    if (!this._topPlaceholder) {
      return;
    }

    ReactDom.unmountComponentAtNode(this._topPlaceholder.domElement);
    this._topPlaceholder.dispose();
    this._topPlaceholder = undefined;
  }

  private _disposeBottomPlaceholder(): void {
    if (!this._bottomPlaceholder) {
      return;
    }

    ReactDom.unmountComponentAtNode(this._bottomPlaceholder.domElement);
    this._bottomPlaceholder.dispose();
    this._bottomPlaceholder = undefined;
  }
}

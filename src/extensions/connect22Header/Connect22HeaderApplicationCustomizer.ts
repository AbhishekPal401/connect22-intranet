import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Log } from '@microsoft/sp-core-library';
import {
  BaseApplicationCustomizer,
  PlaceholderContent,
  PlaceholderName
} from '@microsoft/sp-application-base';
import TopHeader from './components/TopHeader';

const LOG_SOURCE: string = 'Connect22HeaderApplicationCustomizer';
const BODY_CLASS: string = 'connect22-header-active';

export default class Connect22HeaderApplicationCustomizer
  extends BaseApplicationCustomizer<Record<string, never>> {
  private _topPlaceholder: PlaceholderContent | undefined;

  public onInit(): Promise<void> {
    this.context.placeholderProvider.changedEvent.add(this, this._renderTopPlaceholder);
    this._renderTopPlaceholder();
    return Promise.resolve();
  }

  private _renderTopPlaceholder = (): void => {
    if (this._topPlaceholder && !document.body.contains(this._topPlaceholder.domElement)) {
      this._disposeTopPlaceholder();
    }

    if (!this._topPlaceholder) {
      this._topPlaceholder = this.context.placeholderProvider.tryCreateContent(PlaceholderName.Top);
    }

    if (!this._topPlaceholder) {
      Log.error(LOG_SOURCE, new Error('The SharePoint top placeholder is not available.'));
      return;
    }

    document.body.classList.add(BODY_CLASS);
    ReactDom.render(React.createElement(TopHeader), this._topPlaceholder.domElement);
  };

  protected onDispose(): void {
    this.context.placeholderProvider.changedEvent.remove(this, this._renderTopPlaceholder);
    this._disposeTopPlaceholder();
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
}

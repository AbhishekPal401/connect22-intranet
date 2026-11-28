import * as React from 'react';
import styles from './Home.module.scss';
import type { IHomeProps } from './IHomeProps';
import type {
  IHomepageNavigation,
  IHomepageWidgets,
  IHeroSlide,
  ILatestUpdate,
  IRecentAction,
  ISpotlight,
  IStoryDraft,
  IUpcomingEvents
} from '../../../models/IHomepageModels';
import navigationData from '../../../data/navigation.mock.json';
import widgetsData from '../../../data/widgets.mock.json';
import heroSlidesData from '../../../data/heroSlides.mock.json';
import latestUpdatesData from '../../../data/latestUpdates.mock.json';
import upcomingEventsData from '../../../data/upcomingEvents.mock.json';
import recentActionsData from '../../../data/recentActions.mock.json';
import spotlightData from '../../../data/spotlight.mock.json';
import GreetingBar from './GreetingBar/GreetingBar';
import HeroCarousel from './HeroCarousel/HeroCarousel';
import LatestUpdates from './LatestUpdates/LatestUpdates';
import UpcomingEvents from './UpcomingEvents/UpcomingEvents';
import RecentActions from './RecentActions/RecentActions';
import SpotlightCard from './SpotlightCard/SpotlightCard';
import SubmitStoryModal from './SubmitStoryModal/SubmitStoryModal';
import Footer from './Footer/Footer';

const homepageNavigation: IHomepageNavigation = navigationData as IHomepageNavigation;
const homepageWidgets: IHomepageWidgets = widgetsData as IHomepageWidgets;
const heroSlides: IHeroSlide[] = heroSlidesData as IHeroSlide[];
const latestUpdates: ILatestUpdate[] = latestUpdatesData as ILatestUpdate[];
const upcomingEvents: IUpcomingEvents = upcomingEventsData as IUpcomingEvents;
const recentActions: IRecentAction[] = recentActionsData as IRecentAction[];
const spotlight: ISpotlight = spotlightData as ISpotlight;

interface IHomeState {
  isSubmitStoryOpen: boolean;
  submittedStories: IStoryDraft[];
}

export default class Home extends React.Component<IHomeProps, IHomeState> {
  public state: IHomeState = {
    isSubmitStoryOpen: false,
    submittedStories: []
  };

  private _openStoryModal = (): void => {
    this.setState({ isSubmitStoryOpen: true });
  };

  private _closeStoryModal = (): void => {
    this.setState({ isSubmitStoryOpen: false });
  };

  private _submitStory = (draft: IStoryDraft): Promise<void> => new Promise(resolve => {
    this.setState(
      previousState => ({ submittedStories: [...previousState.submittedStories, draft] }),
      resolve
    );
  });

  public render(): React.ReactElement<IHomeProps> {
    return (
      <>
        <main className={styles.home} data-connect22-home="">
          <GreetingBar userName={homepageNavigation.userProfile.name} widgets={homepageWidgets} />
          <div className={styles.upperDashboardGrid}>
            <HeroCarousel slides={heroSlides} />
            <LatestUpdates updates={latestUpdates} />
            <UpcomingEvents calendar={upcomingEvents} />
          </div>
          <div className={styles.lowerDashboardGrid}>
            <RecentActions actions={recentActions} onSubmitStory={this._openStoryModal} />
            <SpotlightCard spotlight={spotlight} />
          </div>
          <Footer year={2026} />
        </main>
        <SubmitStoryModal
          isOpen={this.state.isSubmitStoryOpen}
          onClose={this._closeStoryModal}
          onSubmit={this._submitStory}
        />
      </>
    );
  }
}

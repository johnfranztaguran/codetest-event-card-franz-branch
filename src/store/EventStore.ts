import {
  action,
  computed,
  makeAutoObservable,
  observable,
  runInAction,
} from 'mobx';
import {
  categories,
  groupCategoryEvents,
  sortListEventsByCategory,
} from '../utils/helper';
import {
  transformFoursquare,
  transformTicketmaster,
  transformYelp,
} from '../utils/transformer';

import { getMockData } from '../services/apiService';

export class EventStore {
  root: any = null;
  fourSquareItem: any = [];
  ticketMasterItem: any = [];
  yelpItem: any = [];
  events: any = [];
  categories: any = [];

  constructor(root: any) {
    this.root = root;
    makeAutoObservable(this, {
      fourSquareItem: observable,
      ticketMasterItem: observable,
      yelpItem: observable,
      events: observable,
      categories: observable,
      setTransformDataEvents: action,
      getDataEvents: computed,
    });
  }

  async setTransformDataEvents() {
    this.root.action.setLoadingAction(true);
    try {
      const items = await getMockData();
      const foursquare = await transformFoursquare(items.foursquare);
      const ticketmaster = await transformTicketmaster(items.ticketmaster);
      const yelp = await transformYelp(items.yelp);
      const initMerge = [
        ...ticketmaster,
        ...foursquare,
        ...yelp,
      ];
      const groupedEvents = groupCategoryEvents(initMerge);
      const getCategories = categories(groupedEvents);
      const mergedEvents = sortListEventsByCategory(getCategories, groupedEvents);
      runInAction(() => {
        this.fourSquareItem = foursquare;
        this.ticketMasterItem = ticketmaster;
        this.yelpItem = yelp;
        this.events = mergedEvents;
        this.categories = getCategories;
        this.root.action.setLoadingAction(false);
      });
    } catch (err) {
      this.root.action.setErrorMsgAction({description: String(err)});
      this.root.action.setModalAction(true);
      console.error('Error transforming data:', err);
      throw err;
    }
  }

  get getDataEvents() {
    const initMerge = [
      ...this.ticketMasterItem,
      ...this.fourSquareItem,
      ...this.yelpItem,
    ];
    const groupedEvents = groupCategoryEvents(initMerge);
    const getCategories = categories(groupedEvents);
    const mergedEvents = sortListEventsByCategory(getCategories, groupedEvents);
    return mergedEvents;
  }
}

// export const eventStore = new EventStore();
export default EventStore;

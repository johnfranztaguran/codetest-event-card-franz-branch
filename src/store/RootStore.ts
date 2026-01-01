import DispatchStore from './DispatchStore';
import EventStore from './EventStore';

class RootStore {
  events;
  action;
  constructor() {
    this.events = new EventStore(this);
    this.action = new DispatchStore(this);
  }
}

export const storeInstance = new RootStore();

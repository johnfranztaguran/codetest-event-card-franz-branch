import {
  action,
  makeAutoObservable,
  observable,
  runInAction,
} from 'mobx';

class DispatchStore {
  root: any = null;
  selectedEvent: any = {};
  isLoading: boolean = false;
  isModal: boolean = false;
  modalObj: any = {
    title: 'Opps! Something Wrong!',
    description: 'Something went wrong while retrieving the information. Please refresh the page or try again in a few moments.',
    btnLabel: 'Cancel',
  };
  errorMsg: string = 'Something went wrong while retrieving the information. Please refresh the page or try again in a few moments.';
  userData: any = {
    granted: false,
    coord: {},
  };
  constructor(root: any) {
    this.root = root;
    makeAutoObservable(this, {
      handleSelectedCategory: action,
      selectedEvent: observable,
      selectedEventAction: action,
      isLoading: observable,
      errorMsg: observable,
      setLoadingAction: action,
      isModal: observable,
      setModalAction: action,
      modalObj: observable,
      userData: observable,
      userDataAction: action,
    });
  }

  handleSelectedCategory(categories: any) {
    this.setLoadingAction(true);
    runInAction(() => {
      const getEvents = this.root.events.getDataEvents;
      if (categories[0] === 'All') {
        this.root.events.events = getEvents;
      } else {
        const filteredEvents = getEvents.filter((event: any) => {
          if (categories.includes(String(event.category))) {
            return true;
          }
          return false;
        });
        this.root.events.events = filteredEvents;
      }
      this.setLoadingAction(false);
    });
  }

  selectedEventAction(selected: any) {
    runInAction(() => {
      this.selectedEvent = selected;
    });
  }

  setLoadingAction(loading: boolean) {
    runInAction(() => {
      this.isLoading = loading;
    });
  }

  setModalAction(show: boolean) {
    this.isModal = show;
  }

  setErrorMsgAction(param: any) {
    // this.errorMsg = err;
    this.modalObj = {
      ...this.modalObj,
      description: param?.description,
      btnLabel: param?.btnLabel,
      title: param?.title,
    };
  }

  userDataAction(param: any) {
    this.userData = {
      ...this.userData,
      granted: param?.permission,
      coord: param?.coord,
    };
  }
}

export default DispatchStore;

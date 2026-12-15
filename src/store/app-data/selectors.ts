import { NameSpace } from '../../const';
import type { State } from '../../types/state';
import type { Offer } from '../../types/offers';

const getOffers = (state: State): Offer[] => state[NameSpace.DATA].offers;
const getOffersDataLoadingStatus = (state: State): boolean =>
  state[NameSpace.DATA].isOffersDataLoading;
const getErrorStatus = (state: State): boolean =>
  state[NameSpace.DATA].hasError;

export { getOffers, getOffersDataLoadingStatus, getErrorStatus };

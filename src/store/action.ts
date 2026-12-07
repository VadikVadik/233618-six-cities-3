import { createAction } from '@reduxjs/toolkit';
import type { Offer, CityName } from '../types/offers';
import type { SortingType } from '../types/sorting';

const setCity = createAction('setCity', (city: CityName) => ({
  payload: city,
}));

const setSortingType = createAction(
  'setSortingType',
  (sortingType: SortingType) => ({ payload: sortingType }),
);

const loadOffers = createAction<Offer[]>('loadOffers');
const setOffersDataLoadingStatus = createAction<boolean>(
  'setOffersDataLoadingStatus',
);

export { setCity, setSortingType, loadOffers, setOffersDataLoadingStatus };

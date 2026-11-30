import { createAction } from '@reduxjs/toolkit';
import type { Offer, CityName } from '../types/offers';

const setCity = createAction('setCity', (city: CityName) => ({
  payload: city,
}));

const setOffers = createAction('setOffers', (offers: Offer[]) => ({
  payload: offers,
}));

export { setCity, setOffers };

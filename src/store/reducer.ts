import { createReducer } from '@reduxjs/toolkit';
import {
  setCity,
  setSortingType,
  loadOffers,
  setOffersDataLoadingStatus,
  requireAuthorization,
  setError,
  setUserData,
} from './action';
import { CITIES, AuthorizationStatus, SortingTypes } from '../const';
import type { City, Offer } from '../types/offers';
import type { SortingType } from '../types/sorting';
import type { UserData } from '../types/user';

type InitialState = {
  city: City['name'];
  offers: Offer[];
  sortingType: SortingType;
  isOffersDataLoading: boolean;
  authorizationStatus: AuthorizationStatus;
  error: string | null;
  user: UserData | null;
};

const initialState: InitialState = {
  city: CITIES[0],
  offers: [],
  sortingType: SortingTypes.POPULAR,
  isOffersDataLoading: false,
  authorizationStatus: AuthorizationStatus.UNKNOWN,
  error: null,
  user: null,
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(setCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(setSortingType, (state, action) => {
      state.sortingType = action.payload;
    })
    .addCase(loadOffers, (state, action) => {
      state.offers = action.payload;
    })
    .addCase(setOffersDataLoadingStatus, (state, action) => {
      state.isOffersDataLoading = action.payload;
    })
    .addCase(requireAuthorization, (state, action) => {
      state.authorizationStatus = action.payload;
    })
    .addCase(setError, (state, action) => {
      state.error = action.payload;
    })
    .addCase(setUserData, (state, action) => {
      state.user = action.payload;
    });
});

export { reducer };

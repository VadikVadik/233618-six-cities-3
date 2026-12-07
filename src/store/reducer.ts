import { createReducer } from '@reduxjs/toolkit';
import {
  setCity,
  setSortingType,
  loadOffers,
  setOffersDataLoadingStatus,
} from './action';
import { INITIAL_CITY, DEFAULT_SORTING_TYPE } from '../const';
import type { Offer } from '../types/offers';
import type { SortingType } from '../types/sorting';

type InitialState = {
  city: string;
  offers: Offer[];
  sortingType: SortingType;
  isOffersDataLoading: boolean;
};

const initialState: InitialState = {
  city: INITIAL_CITY,
  offers: [],
  sortingType: DEFAULT_SORTING_TYPE,
  isOffersDataLoading: false,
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
    });
});

export { reducer };

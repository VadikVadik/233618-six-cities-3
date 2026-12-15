import { createSlice } from '@reduxjs/toolkit';
import { NameSpace } from '../../const';
import { fetchOffersAction } from '../api-actions';
import type { AppData } from '../../types/state';

const initialState: AppData = {
  offers: [],
  isOffersDataLoading: false,
  hasError: false,
};

const appData = createSlice({
  name: NameSpace.DATA,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchOffersAction.pending, (state) => {
        state.isOffersDataLoading = true;
        state.hasError = false;
      })
      .addCase(fetchOffersAction.fulfilled, (state, action) => {
        state.offers = action.payload;
        state.isOffersDataLoading = false;
      })
      .addCase(fetchOffersAction.rejected, (state) => {
        state.isOffersDataLoading = false;
        state.hasError = true;
      });
  },
});

export { appData };

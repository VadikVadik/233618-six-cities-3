import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { NameSpace, CITIES, SortingTypes } from '../../const';
import type { AppProcess } from '../../types/state';
import type { CityName } from '../../types/offers';
import type { SortingType } from '../../types/sorting';

const initialState: AppProcess = {
  city: CITIES[0],
  sortingType: SortingTypes.POPULAR,
};

const appProcess = createSlice({
  name: NameSpace.APP,
  initialState,
  reducers: {
    setCity: (state, action: PayloadAction<CityName>) => {
      state.city = action.payload;
    },
    setSortingType: (state, action: PayloadAction<SortingType>) => {
      state.sortingType = action.payload;
    },
  },
});

export const { setCity, setSortingType } = appProcess.actions;
export { appProcess };

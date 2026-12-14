import { AxiosInstance } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  loadOffers,
  setOffersDataLoadingStatus,
  requireAuthorization,
  setError,
  redirectToRoute,
  setUserData,
} from './action';
import { saveToken, dropToken } from '../services/token';
import {
  ApiRoute,
  AuthorizationStatus,
  TIMEOUT_SHOW_ERROR,
  AppRoute,
} from '../const';
import { store } from '.';
import type { AppDispatch, State } from '../types/state';
import type { Offer } from '../types/offers';
import type { AuthData } from '../types/auth-data';
import type { UserData } from '../types/user';

const clearErrorAction = createAsyncThunk('clearError', () => {
  setTimeout(() => store.dispatch(setError(null)), TIMEOUT_SHOW_ERROR);
});

const fetchOffersAction = createAsyncThunk<
  void,
  undefined,
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>('data/fetchOffers', async (_arg, { dispatch, extra: api }) => {
  dispatch(setOffersDataLoadingStatus(true));
  const { data } = await api.get<Offer[]>(ApiRoute.OFFERS);
  dispatch(setOffersDataLoadingStatus(false));
  dispatch(loadOffers(data));
});

const checkAuthAction = createAsyncThunk<
  void,
  undefined,
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>('user/checkAuth', async (_arg, { dispatch, extra: api }) => {
  try {
    const { data } = await api.get<UserData>(ApiRoute.LOGIN);
    dispatch(requireAuthorization(AuthorizationStatus.AUTH));
    dispatch(setUserData(data));
  } catch {
    dispatch(requireAuthorization(AuthorizationStatus.NO_AUTH));
  }
});

const loginAction = createAsyncThunk<
  void,
  AuthData,
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>(
  'user/login',
  async ({ login: email, password }, { dispatch, extra: api }) => {
    const { data } = await api.post<UserData>(ApiRoute.LOGIN, {
      email,
      password,
    });

    saveToken(data.token);
    dispatch(setUserData(data));
    dispatch(requireAuthorization(AuthorizationStatus.AUTH));
    dispatch(redirectToRoute(AppRoute.ROOT));
  },
);

const logoutAction = createAsyncThunk<
  void,
  undefined,
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>('user/logout', async (_arg, { dispatch, extra: api }) => {
  await api.delete(ApiRoute.LOGOUT);
  dropToken();
  dispatch(setUserData(null));
  dispatch(requireAuthorization(AuthorizationStatus.NO_AUTH));
});

export {
  clearErrorAction,
  fetchOffersAction,
  checkAuthAction,
  loginAction,
  logoutAction,
};

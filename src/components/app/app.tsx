import { Routes, Route } from 'react-router-dom';
import MainLayout from '../main-layout/main-layout';
import MainScreen from '../../pages/main-screen/main-screen';
import LoginScreen from '../../pages/login-screen/login-screen';
import FavoritesScreen from '../../pages/favorites-screen/favorites-screen';
import OfferScreen from '../../pages/offer-screen/offer-screen';
import NotFoundScreen from '../../pages/not-found-screen/not-found-screen';
import PrivateRoute from '../private-route/private-route';
import LoadingScreen from '../../pages/loading-screen/loading-screen';
import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppSelector } from '../../hooks';
import HistoryRouter from '../history-route/history-route';
import browserHistory from '../../browser-history';

function App() {
  const authorizationStatus = useAppSelector(
    (state) => state.authorizationStatus,
  );
  const isOffersDataLoading = useAppSelector(
    (state) => state.isOffersDataLoading,
  );
  const offersList = useAppSelector((state) => state.offers);

  if (
    authorizationStatus === AuthorizationStatus.UNKNOWN ||
    isOffersDataLoading
  ) {
    return <LoadingScreen />;
  }

  return (
    <HistoryRouter history={browserHistory}>
      <MainLayout>
        <Routes>
          <Route
            path={AppRoute.ROOT}
            element={<MainScreen offers={offersList} />}
          />
          <Route path={AppRoute.LOGIN} element={<LoginScreen />} />
          <Route
            path={AppRoute.FAVORITES}
            element={
              <PrivateRoute>
                <FavoritesScreen offers={offersList} />
              </PrivateRoute>
            }
          />
          <Route path={AppRoute.OFFER} element={<OfferScreen />} />
          <Route path={AppRoute.NOT_FOUND} element={<NotFoundScreen />} />
        </Routes>
      </MainLayout>
    </HistoryRouter>
  );
}

export default App;

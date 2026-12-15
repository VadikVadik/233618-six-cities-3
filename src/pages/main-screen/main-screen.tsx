import CityTabsList from '../../components/city-tabs-list/city-tabs-list';
import CitiesPlacesSection from '../../components/cities-places-section/cities-places-section';
import CitiesNoPlacesSection from '../../components/cities-no-places-section/cities-no-places-section';
import type { Offer } from '../../types/offers';
import { useAppSelector } from '../../hooks';
import { getCity } from '../../store/app-process/selectors';
import cn from 'classnames';

type MainScreenProprs = {
  offers: Offer[];
};

function MainScreen({ offers }: MainScreenProprs) {
  const currentCity = useAppSelector(getCity);
  const currentCityOffers = offers.filter(
    (offer) => offer.city.name === currentCity,
  );

  return (
    <main className="page__main page__main--index">
      <h1 className="visually-hidden">Cities</h1>
      <CityTabsList />
      <div className="cities">
        <div
          className={cn('cities__places-container', 'container', {
            'cities__places-container--empty': !currentCityOffers.length,
          })}
        >
          {currentCityOffers.length ? (
            <CitiesPlacesSection
              offers={currentCityOffers}
              city={currentCity}
            />
          ) : (
            <CitiesNoPlacesSection city={currentCity} />
          )}
        </div>
      </div>
    </main>
  );
}

export default MainScreen;

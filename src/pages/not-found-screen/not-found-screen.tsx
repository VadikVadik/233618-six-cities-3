import { Link } from 'react-router-dom';
import { AppRoute } from '../../const';

function NotFoundScreen() {
  return (
    <main className="page__main page__main--index">
      <div className="container">
        <h1>404 Not Found</h1>
        <Link className="locations__item-link" to={AppRoute.ROOT}>
          Back to main screen
        </Link>
      </div>
    </main>
  );
}

export default NotFoundScreen;

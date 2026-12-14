import { Navigate } from 'react-router-dom';
import { AppRoute } from '../../const';
import { useAppSelector } from '../../hooks';
import { AuthorizationStatus } from '../../const';

type PrivaterouteProps = {
  children: JSX.Element;
};

function PrivateRoute({ children }: PrivaterouteProps) {
  const authorizationStatus = useAppSelector(
    (state) => state.authorizationStatus,
  );

  return authorizationStatus === AuthorizationStatus.AUTH ? (
    children
  ) : (
    <Navigate to={AppRoute.LOGIN} />
  );
}

export default PrivateRoute;

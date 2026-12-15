import { useAppDispatch } from '../../hooks';
import { fetchOffersAction } from '../../store/api-actions';

function ErrorScreen() {
  const dispatch = useAppDispatch();

  return (
    <>
      <p>Failed to load rental offers</p>
      <button
        onClick={() => {
          dispatch(fetchOffersAction());
        }}
        type="button"
      >
        Try again
      </button>
    </>
  );
}

export default ErrorScreen;

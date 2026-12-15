import { NameSpace, AuthorizationStatus } from '../../const';
import type { State } from '../../types/state';
import type { UserData } from '../../types/user';

const getAuthorizationStatus = (state: State): AuthorizationStatus =>
  state[NameSpace.USER].authorizationStatus;

const getAuthCheckedStatus = (state: State): boolean =>
  state[NameSpace.USER].authorizationStatus !== AuthorizationStatus.UNKNOWN;

const getUser = (state: State): UserData | null => state[NameSpace.USER].user;

export { getAuthorizationStatus, getAuthCheckedStatus, getUser };

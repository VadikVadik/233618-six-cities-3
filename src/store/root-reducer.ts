import { combineReducers } from '@reduxjs/toolkit';
import { NameSpace } from '../const';
import { userProcess } from './user-process/user-process';
import { appData } from './app-data/app-data';
import { appProcess } from './app-process/app-process';

const rootReducer = combineReducers({
  [NameSpace.USER]: userProcess.reducer,
  [NameSpace.DATA]: appData.reducer,
  [NameSpace.APP]: appProcess.reducer,
});

export { rootReducer };

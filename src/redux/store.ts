import AsyncStorage from "@react-native-async-storage/async-storage";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { FLUSH, PAUSE, PERSIST, persistReducer, persistStore, PURGE, REGISTER, REHYDRATE } from "redux-persist";
import settingsReducer from './slices/settingsSlices';
import stepsReducer from './slices/stepsSlice';
import rewardsReducer from './slices/rewardsSlice';


const rootReducer = combineReducers({
  steps: stepsReducer,
  rewards: rewardsReducer,
  settings: settingsReducer
}) 

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['steps', 'rewards', 'settings']
}

export const store = configureStore({
  reducer: persistReducer(persistConfig, rootReducer),
  middleware: getDefault => getDefault({
    serializableCheck: {
      ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
    }
  })
})

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
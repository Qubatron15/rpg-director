import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query'
import scenesListSlice from '@/features/scenes/store/scenesListSlice';
import audioSlice from '@/features/audio/store/audioSlice';
import { mongoDbApi } from '@/features/scenes/store/scenesApi';

export const store = configureStore({
  reducer: {
    scenesList: scenesListSlice,
    audio: audioSlice,
    [mongoDbApi.reducerPath]: mongoDbApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(mongoDbApi.middleware),
});

setupListeners(store.dispatch)

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

import { configureStore } from '@reduxjs/toolkit';
import locationReducer from '../features/locations/locationSlice';
import userReducer from '../features/users/userSlice';

export const store = configureStore({
    reducer: {
        locations: locationReducer,
        users: userReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export interface Location {
    id: number;
    name: string;
}

interface LocationState {
    countries: Location[];
    departments: Location[];
    municipalities: Location[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: LocationState = {
    countries: [],
    departments: [],
    municipalities: [],
    status: 'idle',
};

export const fetchCountries = createAsyncThunk('locations/fetchCountries', async () => {
    const response = await api.get('/users/countries');
    return response.data;
});

export const fetchDepartments = createAsyncThunk('locations/fetchDepartments', async (countryId: number) => {
    const response = await api.get(`/users/departments/${countryId}`);
    return response.data;
});

export const fetchMunicipalities = createAsyncThunk('locations/fetchMunicipalities', async (departmentId: number) => {
    const response = await api.get(`/users/municipalities/${departmentId}`);
    return response.data;
});

const locationSlice = createSlice({
    name: 'locations',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCountries.fulfilled, (state, action) => {
                state.countries = action.payload;
            })
            .addCase(fetchDepartments.fulfilled, (state, action) => {
                state.departments = action.payload;
                state.municipalities = []; // Reset municipalities when department changes
            })
            .addCase(fetchMunicipalities.fulfilled, (state, action) => {
                state.municipalities = action.payload;
            });
    },
});

export default locationSlice.reducer;

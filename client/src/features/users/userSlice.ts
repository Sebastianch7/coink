import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

interface UserRegistration {
    name: string;
    phone: string;
    address: string;
    municipalityId: number;
}

interface UserState {
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}

const initialState: UserState = {
    status: 'idle',
    error: null,
};

export const registerUser = createAsyncThunk('users/register', async (userData: UserRegistration, { rejectWithValue }) => {
    try {
        const response = await api.post('/users', userData);
        return response.data;
    } catch (err: any) {
        return rejectWithValue(err.response.data);
    }
});

const userSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        resetStatus: (state) => {
            state.status = 'idle';
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(registerUser.fulfilled, (state) => {
                state.status = 'succeeded';
                state.error = null;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload as string;
            });
    },
});

export const { resetStatus } = userSlice.actions;
export default userSlice.reducer;

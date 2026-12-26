import { getOrdersApi } from '@/utils/burger-api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { logoutUser } from '../user/userSlice';

import type { RootState } from '../store';
import type { TOrder } from '@/utils/types';

export type ProfileOrderState = {
  orders: TOrder[];
  isLoading: boolean;
  err: string | null;
};

const initialState: ProfileOrderState = {
  orders: [],
  isLoading: false,
  err: null,
};

export const fetchProfileOrders = createAsyncThunk<
  TOrder[],
  void,
  { rejectValue: string }
>('profileOrders/fetchProfileOrders', async (_, { rejectWithValue }) => {
  try {
    return await getOrdersApi();
  } catch (err) {
    return rejectWithValue(
      err instanceof Error ? err.message : 'Не удалось загрузить историю заказов'
    );
  }
});

const profileOrdersSlice = createSlice({
  name: 'profileOrders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfileOrders.pending, (state) => {
        state.isLoading = true;
        state.err = null;
      })
      .addCase(fetchProfileOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload;
      })
      .addCase(fetchProfileOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.err = action.payload ?? 'Ошибка загрузка истории';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.orders = [];
        state.err = null;
      })
      .addCase(logoutUser.rejected, (state) => {
        state.orders = [];
        state.err = null;
      });
  },
});

export const profileOrderReducer = profileOrdersSlice.reducer;
export const selectProfileOrders = (state: RootState): TOrder[] =>
  state.profileOrders.orders;
export const selectProfileOrdersLoading = (state: RootState): boolean =>
  state.profileOrders.isLoading;
export const selectProfileOrdersErr = (state: RootState): string | null =>
  state.profileOrders.err;

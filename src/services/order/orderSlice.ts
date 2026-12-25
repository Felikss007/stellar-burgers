import { getOrderByNumberApi, orderBurgerApi } from '@/utils/burger-api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { RootState } from '../store';
import type { TOrder } from '@/utils/types';

export type OrderState = {
  orderRequest: boolean;
  orderModalData: TOrder | null;
  error: string | null;
  order: TOrder | null;
};

const initialState: OrderState = {
  orderRequest: false,
  orderModalData: null,
  error: null,
  order: null,
};

export const orderBurger = createAsyncThunk<TOrder, string[], { rejectValue: string }>(
  'order/orderBurger',
  async (ingredientIds, { rejectWithValue }) => {
    try {
      const res = await orderBurgerApi(ingredientIds);
      return res.order;
    } catch (err) {
      return rejectWithValue(
        err instanceof Error ? err.message : 'Не удалось оформить заказ'
      );
    }
  }
);

export const getOrderByNumber = createAsyncThunk<
  TOrder,
  number,
  { rejectValue: string }
>('order/getOrderByNumber', async (number, { rejectWithValue }) => {
  try {
    const res = await getOrderByNumberApi(number);
    const order = res.orders[0];
    if (!order) {
      return rejectWithValue('Заказ не найден');
    }
    return order;
  } catch (err) {
    return rejectWithValue(
      err instanceof Error ? err.message : 'Не удалось загрузить заказ'
    );
  }
});

export const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearOrder: (state) => {
      state.orderModalData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(orderBurger.pending, (state) => {
        state.orderRequest = true;
        state.error = null;
      })
      .addCase(orderBurger.fulfilled, (state, action) => {
        state.orderRequest = false;
        state.orderModalData = action.payload;
      })
      .addCase(orderBurger.rejected, (state, action) => {
        state.orderRequest = false;
        state.error = action.payload ?? 'Ошибка заказа';
      })
      .addCase(getOrderByNumber.pending, (state) => {
        state.error = null;
      })
      .addCase(getOrderByNumber.fulfilled, (state, action) => {
        state.order = action.payload;
      })
      .addCase(getOrderByNumber.rejected, (state, action) => {
        state.error = action.payload ?? 'Ошибка загрузки заказов';
      });
  },
});

export const { clearOrder } = orderSlice.actions;
export const orderReducer = orderSlice.reducer;
export const selectOrderRequest = (state: RootState): boolean =>
  state.order.orderRequest;
export const selectOrderModalData = (state: RootState): TOrder | null =>
  state.order.orderModalData;
export const selectOrderError = (state: RootState): string | null => state.order.error;
export const selectOrder = (state: RootState): TOrder | null => state.order.order;

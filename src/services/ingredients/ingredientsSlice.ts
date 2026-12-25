import { getIngredientsApi } from '@/utils/burger-api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { RootState } from '../store';
import type { TIngredient } from '@/utils/types';

export type IngredientsState = {
  ingredients: TIngredient[];
  isLoading: boolean;
  error: Error | null;
};

const initialState: IngredientsState = {
  ingredients: [],
  isLoading: true,
  error: null,
};

export const fetchIngredients = createAsyncThunk<
  TIngredient[],
  void,
  { rejectValue: Error }
>('ingredients/fetchIngredients', async (_, { rejectWithValue }) => {
  try {
    return await getIngredientsApi();
  } catch (err) {
    return rejectWithValue(
      err instanceof Error ? err : new Error('Не удалось загрузить ингредиенты')
    );
  }
});

const ingredientsSlice = createSlice({
  name: 'ingredients',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchIngredients.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchIngredients.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ingredients = action.payload;
      })
      .addCase(fetchIngredients.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload ?? new Error(action.error.message ?? 'Ошибка загрузки');
      });
  },
});

export const ingredientsReducer = ingredientsSlice.reducer;

export const selectIngredients = (state: RootState): TIngredient[] =>
  state.ingredients.ingredients;
export const selectIngredientsLoading = (state: RootState): boolean =>
  state.ingredients.isLoading;
export const selectIngredientsError = (state: RootState): Error | null =>
  state.ingredients.error;

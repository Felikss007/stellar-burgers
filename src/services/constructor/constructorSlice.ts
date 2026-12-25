import { createSlice, type PayloadAction, nanoid } from '@reduxjs/toolkit';

import type { RootState } from '../store';
import type { TConstructorIngredient, TIngredient } from '@/utils/types';

export type ConstructorState = {
  bun: TConstructorIngredient | null;
  ingredients: TConstructorIngredient[];
};

const initialState: ConstructorState = {
  bun: null,
  ingredients: [],
};

export const consturctorSlice = createSlice({
  name: 'constructor',
  initialState,
  reducers: {
    setBun: (state, action: PayloadAction<TIngredient>) => {
      state.bun = { ...action.payload, id: nanoid() };
    },
    addIngredient: (state, action: PayloadAction<TIngredient>) => {
      state.ingredients.push({ ...action.payload, id: nanoid() });
    },
    removeIngredient: (state, action: PayloadAction<string>) => {
      state.ingredients = state.ingredients.filter((item) => item.id !== action.payload);
    },
    moveIngredient: (state, action: PayloadAction<{ from: number; to: number }>) => {
      const { from, to } = action.payload;
      if (from === to) return;
      const [moved] = state.ingredients.splice(from, 1);
      state.ingredients.splice(to, 0, moved);
    },
    clearConstructor: (state) => {
      state.bun = null;
      state.ingredients = [];
    },
  },
});

export const {
  setBun,
  addIngredient,
  removeIngredient,
  moveIngredient,
  clearConstructor,
} = consturctorSlice.actions;

export const constructorReducer = consturctorSlice.reducer;

export const selectConstructorItems = (state: RootState): ConstructorState =>
  state.burgerConstructor;

export const selectConstructorBun = (state: RootState): TConstructorIngredient | null =>
  state.burgerConstructor.bun;

export const selectConstructorIngredients = (
  state: RootState
): TConstructorIngredient[] => state.burgerConstructor.ingredients;

import { combineReducers } from '@reduxjs/toolkit';

import { constructorReducer } from './constructor/constructorSlice';
import { feedRedcer } from './feed/feedSlice';
import { ingredientsReducer } from './ingredients/ingredientsSlice';
import { orderReducer } from './order/orderSlice';
import { profileOrderReducer } from './profile-orders/profileOrderSlice';
import { userReducer } from './user/userSlice';

// TODO: Заменить на настоящий корневой редьюсер
export const rootReducer = combineReducers({
  ingredients: ingredientsReducer,
  user: userReducer,
  burgerConstructor: constructorReducer,
  order: orderReducer,
  feed: feedRedcer,
  profileOrders: profileOrderReducer,
});

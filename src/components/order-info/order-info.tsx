import { selectFeedOrders } from '@/services/feed/feedSlice';
import { selectIngredients } from '@/services/ingredients/ingredientsSlice';
import {
  getOrderByNumber,
  selectOrder,
  selectOrderError,
} from '@/services/order/orderSlice';
import { selectProfileOrders } from '@/services/profile-orders/profileOrderSlice';
import { useDispatch, useSelector } from '@/services/store';
import { Preloader, OrderInfoUI } from '@ui';
import { useMemo, useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';

import type { TIngredient } from '@utils-types';

type TIngredientsWithCount = Record<string, TIngredient & { count: number }>;

export const OrderInfo = (): React.JSX.Element => {
  const { number } = useParams<{ number: string }>();
  const dispatch = useDispatch();

  const feedOrders = useSelector(selectFeedOrders);
  const profileOrders = useSelector(selectProfileOrders);
  const orderFromStore = useSelector(selectOrder);
  const ingredients = useSelector(selectIngredients);
  const orderError = useSelector(selectOrderError);

  const orderNumber = Number(number);

  const orderData =
    feedOrders.find((order) => order.number === orderNumber) ??
    profileOrders.find((order) => order.number === orderNumber) ??
    orderFromStore;

  useEffect(() => {
    if (!orderData && number) {
      void dispatch(getOrderByNumber(orderNumber));
    }
  }, [dispatch, orderData, number, orderNumber]);

  const orderInfo = useMemo(() => {
    if (!orderData || !ingredients.length) return null;

    const date = new Date(orderData.createdAt);

    const ingredientsInfo = orderData.ingredients.reduce<TIngredientsWithCount>(
      (acc, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);
          if (ingredient) {
            acc[item] = { ...ingredient, count: 1 };
          }
        } else {
          acc[item].count++;
        }
        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return {
      ...orderData,
      ingredientsInfo,
      date,
      total,
    };
  }, [orderData, ingredients]);

  if (orderError && !orderData) {
    return <Navigate to="/404" replace />;
  }

  if (!orderInfo) {
    return <Preloader />;
  }

  return <OrderInfoUI orderInfo={orderInfo} />;
};

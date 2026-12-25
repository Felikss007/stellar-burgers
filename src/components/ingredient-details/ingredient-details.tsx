import { selectIngredients } from '@/services/ingredients/ingredientsSlice';
import { useSelector } from '@/services/store';
import { IngredientDetailsUI } from '@ui';
import { Navigate, useParams } from 'react-router-dom';

export const IngredientDetails = (): React.JSX.Element => {
  // TODO: Взять переменную из стора
  const { id } = useParams<{ id: string }>();
  const ingredients = useSelector(selectIngredients);
  const ingredientData = ingredients.find((item) => item._id === id);

  if (!ingredientData) {
    return <Navigate to="*" replace />;
  }

  return <IngredientDetailsUI ingredientData={ingredientData} />;
};

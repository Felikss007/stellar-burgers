import { useSelector } from '@/services/store';
import { selectUser } from '@/services/user/userSlice';
import { AppHeaderUI } from '@ui';

export const AppHeader = (): React.JSX.Element => {
  const user = useSelector(selectUser);
  const userName = user?.name ?? undefined;

  return <AppHeaderUI userName={userName} />;
};

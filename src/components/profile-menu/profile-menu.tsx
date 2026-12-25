import { useDispatch } from '@/services/store';
import { logoutUser } from '@/services/user/userSlice';
import { ProfileMenuUI } from '@ui';
import { useLocation, useNavigate } from 'react-router-dom';

export const ProfileMenu = (): React.JSX.Element => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = (): void => {
    // TODO: Разлогинить пользователя
    dispatch(logoutUser())
      .unwrap()
      .then(() => {
        void navigate('/login', { replace: true });
      })
      .catch(() => {
        /* empty */
      });
  };

  return <ProfileMenuUI handleLogout={handleLogout} pathname={pathname} />;
};

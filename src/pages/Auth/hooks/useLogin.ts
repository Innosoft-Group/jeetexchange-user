import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { useLoginMutation, useDemoLoginMutation } from '@/store/api/authApi';
import { useAppDispatch } from '@/hooks/redux';
import { setToken } from '@/store/slices/authSlice';
import { openModal } from '@/store/slices/modalSlice';
import { LoginFormData, loginSchema } from '@/utils/validations';
import { getPlatform } from '@/utils';
import { toast } from 'react-toastify';

export const useLoginPage = (options?: { onSuccess?: () => void }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });
  const { reset } = form;
  const [login, { isLoading }] = useLoginMutation();
  const [demoLogin] = useDemoLoginMutation();
  const deviceType = getPlatform();

  // const [captchaId, setCaptchaId] = useState('');
  // const [refreshKey, setRefreshKey] = useState(0);

  const handleLogin = async (data: LoginFormData) => {
    try {
      const payload = {
        username: data.username.trim(),
        password: data.password,
        // captchaId,
        // captchaText: data.captcha,
        device: deviceType ?? 'Desktop',
      };

      const res = await login(payload).unwrap();

      if (res?.role?.name !== 'USER') {
        toast.error('Unauthorized');
        return;
      }

      if (res?.accessToken) {
        dispatch(setToken(res.accessToken));
        toast.success('Login successful!');
        reset();
        options?.onSuccess?.();
        // first login: force password change, otherwise show welcome banner
        dispatch(openModal({ name: res.passwordChanged ? 'welcomeBanner' : 'changePassword' }));
      }
    } catch (err: any) {
      toast.error(err?.data?.message || 'Login failed!');
    }
    // finally {
    //   setRefreshKey((prev) => prev + 1);
    // }
  };

  const handleDemoLogin = async () => {
    try {
      const res = await demoLogin().unwrap();
      if (res?.accessToken) {
        dispatch(setToken(res.accessToken));
        toast.success('Login successful!');
        options?.onSuccess?.();
        dispatch(openModal({ name: 'welcomeBanner' }));
        navigate('/', { replace: true });
      }
    } catch {
      toast.error('Demo login failed');
    }
  };

  return {
    // form
    form,

    // states
    // captchaId,
    // refreshKey,
    isLoading,

    // setCaptchaId,

    // handlers
    handleLogin,
    handleDemoLogin,
  };
};

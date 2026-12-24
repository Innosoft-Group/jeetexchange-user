import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCreateCasinoSessionMutation } from '@/store/api/casinoApi';
import { useIsDemoUser } from '@/hooks/redux';
import { getPlatform } from '@/utils';

export const useGame = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const isDemoUser = useIsDemoUser();

  const [createSession] = useCreateCasinoSessionMutation();
  const [gameUrl, setGameUrl] = useState<string | null>(null);

  const gameName = searchParams.get('name') || '';
  const gameProvider = searchParams.get('provider') || '';

  useEffect(() => {
    if (!id) {
      toast.error('No game selected');
      navigate(-1);
      return;
    }

    if (isDemoUser) {
      toast.error('Demo users are not allowed to play casino games.');
      navigate(-1);
      return;
    }

    let isCancelled = false;

    (async () => {
      try {
        const result = await createSession({ id: Number(id), platform: getPlatform(), provider: gameProvider }).unwrap();
        if (isCancelled) return;

        if (result?.success && result?.url) {
          setGameUrl(result.url);
        } else {
          toast.error(result?.message || 'Failed to create game session');
          navigate(-1);
        }
      } catch (err: any) {
        if (isCancelled) return;
        toast.error(err?.data?.message || 'Failed to create game session');
        navigate(-1);
      }
    })();

    return () => {
      isCancelled = true;
    };
  }, [id, gameProvider, isDemoUser, createSession, navigate]);

  const handleClose = () => {
    navigate(-1);
  };

  return {
    gameUrl,
    gameName,
    gameProvider,
    handleClose,
  };
};

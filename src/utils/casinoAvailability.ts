import { toast } from 'react-toastify';

/**
 * Casino games are listed but cannot be played yet.
 * Set this to true to let users launch games again.
 */
export const CASINO_PLAY_ENABLED: boolean = false;

const CASINO_UNAVAILABLE_MESSAGE =
  'Casino games are coming soon! They are not available to play just yet. Thank you for your patience.';

export const showCasinoUnavailableMessage = () => {
  // Fixed toastId so repeated taps don't stack the same message
  toast.info(CASINO_UNAVAILABLE_MESSAGE, { toastId: 'casino-unavailable' });
};

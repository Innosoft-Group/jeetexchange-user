// App name and public link come from .env so they can differ per environment
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'JeetExchange';

// Falls back to the domain the app is open on. Trailing slashes are dropped so paths can be appended.
export const APP_LINK = (import.meta.env.VITE_APP_LINK || window.location.origin)
  .trim()
  .replace(/\/+$/, '');

const ACCESS_TOKEN_KEY = 'access_token';

export const tokenStorage = {
  get() {
    return (
      localStorage.getItem(ACCESS_TOKEN_KEY) ||
      sessionStorage.getItem(ACCESS_TOKEN_KEY)
    );
  },

  set(token: string, shouldRemember = true) {
    this.remove();

    if (shouldRemember) {
      localStorage.setItem(ACCESS_TOKEN_KEY, token);
      return;
    }

    sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
  },

  remove() {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  },
};
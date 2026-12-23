const TOKEN_KEY = 'HexSchoolAPIToken';

export const authService = {
  setToken(token: string, expiry: number): void {
    document.cookie = `${TOKEN_KEY}=${token};expires=${new Date(expiry)}; path=/`;
  },

  getToken(): string {
    return document.cookie.replace(
      /(?:(?:^|.*;\s*)HexSchoolAPIToken\s*=\s*([^;]*).*$)|^.*$/,
      '$1',
    );
  },

  clearToken(): void {
    document.cookie = `${TOKEN_KEY}=;expires=${new Date(0)}; path=/`;
  },

  isLoggedIn(): boolean {
    return !!authService.getToken();
  },
};

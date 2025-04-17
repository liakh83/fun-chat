import type { loginFormState } from '@/types/types.ts';
import { validateLogin, validatePassword } from '@/utils/validators';

export const updateInputs = (
  state: loginFormState,
  loginError: HTMLSpanElement,
  passwordError: HTMLSpanElement,
): {
  updateLogin: (value: string) => void;
  updatePassword: (value: string) => void;
} => {
  const updateLogin = (value: string): void => {
    state.login = value;
    state.loginError = validateLogin(value);
    loginError.textContent = state.loginError;
  };

  const updatePassword = (value: string): void => {
    state.password = value;
    state.passwordError = validatePassword(value);
    passwordError.textContent = state.passwordError;
  };

  return { updateLogin, updatePassword };
};

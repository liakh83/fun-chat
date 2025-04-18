import type { loginFormState } from '@/types/types.ts';
import { validateLogin, validatePassword } from '@/utils/validators';

export const updateInputs = (
  state: loginFormState,
  loginError: HTMLSpanElement,
  passwordError: HTMLSpanElement,
  submitButton: HTMLButtonElement,
): {
  updateLogin: (value: string) => void;
  updatePassword: (value: string) => void;
} => {
  const toggleButton = (): void => {
    const isValid = !state.loginError && !state.passwordError;
    submitButton.disabled = !isValid;
  };

  const updateLogin = (value: string): void => {
    state.login = value;
    state.loginError = validateLogin(value);
    loginError.textContent = state.loginError;
    toggleButton();
  };

  const updatePassword = (value: string): void => {
    state.password = value;
    state.passwordError = validatePassword(value);
    passwordError.textContent = state.passwordError;
    toggleButton();
  };

  return { updateLogin, updatePassword };
};

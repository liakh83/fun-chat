import { sendLoginRequest } from '@/services/send-login';
import type { loginFormState } from '@/types/types';
import { navigate } from '@/core/router';

type SubmitParams = {
  state: loginFormState;
  loginInput: HTMLInputElement;
  passwordInput: HTMLInputElement;
  submitButton: HTMLButtonElement;
  updateLogin: (value: string) => void;
  updatePassword: (value: string) => void;
};

export const formHandlers = ({
  state,
  loginInput,
  passwordInput,
  submitButton,
  updateLogin,
  updatePassword,
}: SubmitParams): {
  handleSubmit: (event: SubmitEvent) => void;
  handleKeydown: (event: KeyboardEvent) => void;
} => {
  const handleSubmit = (event: SubmitEvent): void => {
    event.preventDefault();
    updateLogin(loginInput.value);
    updatePassword(passwordInput.value);

    const isValid = !state.loginError && !state.passwordError;
    if (!isValid) return;
    sendLoginRequest(state.login, state.password);
  };

  const handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Enter' && document.activeElement !== submitButton) {
      event.preventDefault();
      submitButton.click();
    }
  };

  return { handleSubmit, handleKeydown };
};

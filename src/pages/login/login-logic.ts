import type { loginFormState, loginFormElements } from '@/types/types';
import { updateInputs } from '@/pages/login/update-Inputs';
import { formHandlers } from '@/pages/login/form-handlers';

export const initLoginForm = (elements: loginFormElements): void => {
  const state: loginFormState = {
    login: '',
    password: '',
    loginError: '',
    passwordError: '',
  };

  const { form, loginInput, passwordInput, loginError, passwordError, submitButton } = elements;

  const { updateLogin, updatePassword } = updateInputs(state, loginError, passwordError, submitButton);
  const { handleSubmit, handleKeydown } = formHandlers({
    state,
    loginInput,
    passwordInput,
    submitButton,
    updateLogin,
    updatePassword,
  });

  loginInput.addEventListener('input', () => updateLogin(loginInput.value));
  passwordInput.addEventListener('input', () => updatePassword(passwordInput.value));

  form.addEventListener('submit', handleSubmit);
  form.addEventListener('keydown', handleKeydown);
};

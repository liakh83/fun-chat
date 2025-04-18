import { createButton, createForm } from '@/components/base-components/base-components.ts';
import type { loginFormElements } from '@/types/types';
import type { InputGroup } from '@/types/types.ts';
import { createInputGroup } from '@/components/input-group/input-group.ts';

const createLoginGroup = (): InputGroup => {
  return createInputGroup('Login', {
    attributes: {
      type: 'text',
      name: 'login',
      placeholder: 'Enter your login',
      autocomplete: 'username',
    },
  });
};

const createPasswordGroup = (): InputGroup => {
  return createInputGroup('Password', {
    attributes: {
      type: 'password',
      name: 'password',
      placeholder: 'Enter your password',
      autocomplete: 'current-password',
    },
  });
};

export const createSubmitButton = (): HTMLButtonElement => {
  return createButton({
    textContent: 'Login',
    attributes: {
      type: 'submit',
    },
    disabled: true,
  });
};

export const createLoginFormElement = (): loginFormElements => {
  const { input: loginInput, error: loginError, group: loginGroup } = createLoginGroup();
  const { input: passwordInput, error: passwordError, group: passwordGroup } = createPasswordGroup();
  const submitButton = createSubmitButton();

  const form = createForm({
    children: [loginGroup, passwordGroup, submitButton],
  });

  return {
    form,
    loginInput,
    loginError,
    passwordInput,
    passwordError,
    submitButton,
  };
};

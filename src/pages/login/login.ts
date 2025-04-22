import './login-style.scss';
import { createButton, createDiv } from '@/components/base-components';
import { createLoginFormElement } from './login-elements';
import { initLoginForm } from './login-logic';
import { navigate } from '@/core/router';

export const loginPage = (): HTMLElement => {
  const wrapperForm = createDiv({ className: ['login-page'] });
  const formElement = createLoginFormElement();

  formElement.loginInput.value = '';
  formElement.passwordInput.value = '';
  formElement.submitButton.disabled = true;

  const aboutButton = createButton({
    className: ['button', 'about-button'],
    textContent: 'About app',
    onclick: () => {
      navigate('/about');
    },
  });

  wrapperForm.append(formElement.form, aboutButton);

  initLoginForm(formElement);

  return wrapperForm;
};

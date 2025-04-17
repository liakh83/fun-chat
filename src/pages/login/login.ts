import { createDiv } from '@/components/base-components/base-components';
import { createLoginFormElement } from './login-elements';
import { initLoginForm } from './login-logic';

export const loginPage = (): HTMLElement => {
  const wrapperForm = createDiv({ className: ['login-page'] });
  const formElement = createLoginFormElement();

  wrapperForm.append(formElement.form);

  initLoginForm(formElement);

  return wrapperForm;
};

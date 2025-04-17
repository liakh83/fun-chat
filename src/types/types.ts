export type Route = {
  path: string;
  render: () => HTMLElement;
};

export type InputGroup = {
  input: HTMLInputElement;
  group: HTMLLabelElement;
  error: HTMLSpanElement;
};

export type loginFormElements = {
  form: HTMLFormElement;
  loginInput: HTMLInputElement;
  loginError: HTMLSpanElement;
  passwordInput: HTMLInputElement;
  passwordError: HTMLSpanElement;
  submitButton: HTMLButtonElement;
};

export type loginFormState = {
  login: string;
  loginError: string;
  password: string;
  passwordError: string;
};

const MIN_LOGIN_LENGTH = 4;
const MAX_LOGIN_LENGTH = 12;
const MIN_PASSWORD_LENGTH = 6;

export const validateLogin = (value: string): string => {
  if (!/^[a-zA-Z]+$/.test(value)) {
    return 'Only Latin letters allowed';
  }

  if (value.length < MIN_LOGIN_LENGTH || value.length > MAX_LOGIN_LENGTH) {
    return `Login must be ${MIN_LOGIN_LENGTH}-${MAX_LOGIN_LENGTH} characters`;
  }

  return '';
};

export const validatePassword = (value: string): string => {
  if (value.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }

  if (!/[A-Z]/.test(value)) {
    return 'Password must include at least 1 uppercase letter';
  }

  if (!/\d/.test(value)) {
    return 'Password must include at least 1 digit';
  }

  return '';
};

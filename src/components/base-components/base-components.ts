import '@/components/base-components/base-components.scss';
import { createElement } from '@/utils/create-element';
import type { OptionsElement } from '@/types/interfaces';

export const createButton = (options?: Partial<OptionsElement<'button'>>): HTMLButtonElement => {
  return createElement('button', {
    className: ['button'],
    ...options,
  });
};

export const createForm = (options?: OptionsElement<'form'>): HTMLFormElement => {
  return createElement('form', {
    className: ['form'],
    ...options,
  });
};

export const createInput = (options?: OptionsElement<'input'>): HTMLInputElement => {
  const inputElement = createElement('input', {
    className: ['input'],
    ...options,
  });
  return inputElement;
};

export const createLabel = (options?: OptionsElement<'label'>): HTMLLabelElement => {
  const labelElement = createElement('label', {
    className: ['label'],
    ...options,
  });
  return labelElement;
};

export const createSpan = (options?: OptionsElement<'span'>): HTMLSpanElement => {
  const spanElement = createElement('span', {
    ...options,
  });
  return spanElement;
};

export const createDiv = (options?: OptionsElement<'div'>): HTMLDivElement => {
  const divElement = createElement('div', {
    ...options,
  });
  return divElement;
};

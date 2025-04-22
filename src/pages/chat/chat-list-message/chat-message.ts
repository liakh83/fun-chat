import { createButton, createDiv, createForm, createInput, createSpan } from '@/components/base-components';
import { createElement } from '@/utils/create-element';

export const createListMessage = (user: string): HTMLDivElement => {
  const currentUser = createSpan({
    className: ['current-user'],
    textContent: user,
  });

  const message = createDiv({
    className: ['message-text'],
  });

  const messagesList = createDiv({
    className: ['messagesList'],
    children: [message],
  });

  const inputMessage = createElement('textarea', {
    className: ['inputMessage'],
  });

  const submitButton = createButton({
    className: ['button', 'submit-btn'],
  });

  const form = createForm({
    className: ['form-message'],
    children: [inputMessage, submitButton],
  });

  const wrapperMessage = createDiv({
    className: ['wrapper-list-message'],
    children: [currentUser, messagesList, form],
  });

  return wrapperMessage;
};

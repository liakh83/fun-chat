import '@/pages/chat/chat-list-message/list-message.scss';
import { createButton, createDiv, createForm, createSpan } from '@/components/base-components';
import { createElement } from '@/utils/create-element';

export const createListMessage = (user: string): HTMLDivElement => {
  const currentUser = createSpan({
    className: ['current-user'],
    textContent: user,
  });

  const message = createDiv({
    className: ['message-text'],
    textContent: user,
  });

  const messagesList = createDiv({
    className: ['messages-list'],
    children: [message],
  });

  const inputMessage = createElement('textarea', {
    className: ['input-message'],
  });

  const submitButton = createButton({
    className: ['button', 'submit-btn'],
    textContent: 'Send',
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

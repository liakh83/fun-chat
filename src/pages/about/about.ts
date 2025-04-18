import '@/pages/about/about.scss';
import { createButton, createDiv } from '@/components/base-components/base-components';
import { navigate } from '@/core/router';

export const aboutPage = (): HTMLElement => {
  const wrapper = createDiv({
    className: ['about-page'],
  });

  const conteiner = createDiv({
    className: ['container-content'],
    textContent: 'This project was created for educational purposes as part of the RSSchool JS/FE 2024Q4 course.',
  });

  const backButton = createButton({
    textContent: 'Go Back',
    onclick: () => {
      navigate('/login');
    },
  });

  wrapper.append(conteiner, backButton);

  return wrapper;
};

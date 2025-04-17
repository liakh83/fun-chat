import { createInput, createLabel, createSpan } from '@/components/base-components/base-components.ts';
import type { OptionsElement } from '@/types/interfaces.ts';
import type { InputGroup } from '@/types/types.ts';

export const createInputGroup = (labelText: string, optionsInput: OptionsElement<'input'>): InputGroup => {
  const input = createInput(optionsInput);
  const error = createSpan({
    className: ['error-text'],
  });

  const group = createLabel({
    className: ['input-group'],
    textContent: labelText,
    children: [input, error],
  });

  return {
    input,
    error,
    group,
  };
};

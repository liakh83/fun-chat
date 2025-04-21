export const generateId = (): string => {
  const id = crypto.randomUUID();
  const timesStamp = Date.now();
  return `${id}_${timesStamp}`;
};

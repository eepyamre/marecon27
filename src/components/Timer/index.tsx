const TARGET = 1803027600;

export const Timer = () => {
  const now = Math.floor(Date.now() / 1000);
  const secondsLeft = Math.max(TARGET - now, 0);
  const daysLeft = Math.floor(secondsLeft / 86400);

  return <>{daysLeft} days</>;
};

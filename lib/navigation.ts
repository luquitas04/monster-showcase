let hydrated = false;

export const markHydrated = () => {
  hydrated = true;
};

export const isClientNavigation = () => hydrated;

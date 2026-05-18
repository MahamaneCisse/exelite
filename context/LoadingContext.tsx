"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface LoadingContextType {
  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
  isTransitionComplete: boolean;
  completeTransition: () => void;
}

const LoadingContext = createContext<LoadingContextType>({
  isLoading: true,
  setIsLoading: () => {},
  isTransitionComplete: false,
  completeTransition: () => {},
});

export const useLoading = () => useContext(LoadingContext);

export const LoadingProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitionComplete, setIsTransitionComplete] = useState(false);

  const completeTransition = useCallback(() => {
    setIsTransitionComplete(true);
  }, []);

  return (
    <LoadingContext.Provider
      value={{
        isLoading,
        setIsLoading,
        isTransitionComplete,
        completeTransition,
      }}
    >
      {children}
    </LoadingContext.Provider>
  );
};

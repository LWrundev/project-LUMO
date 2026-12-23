import { useState } from "react";
import { useNavigate } from "react-router";

//- loading邏輯

export default function useLoadingNavigate() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

  const navigateWithLoading = (path: string, delay = 1500, state?: unknown) => {
    setIsLoading(true);

    if (isLoading) return;
    setTimeout(() => {
      navigate(path, { state });
    }, delay);
  };

  return {
    isLoading,
    navigateWithLoading,
  };
}

import { useState, useCallback } from "react";
import monday from "@/services/monday";

type ApiState<T> = {
  data: T | null;
  isLoading: boolean;
  error: string | null;
};

export function useApi<T>() {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    isLoading: false,
    error: null,
  });

  const execute = useCallback(
    async (
      query: string,
      variables?: Record<string, unknown>
    ): Promise<T | null> => {
      setState({ data: null, isLoading: true, error: null });
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const res: any = await monday.api(query, { variables });
        if (res.errors?.length) {
          setState({ data: null, isLoading: false, error: res.errors[0].message });
          return null;
        }
        setState({ data: res.data as T, isLoading: false, error: null });
        return res.data as T;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        setState({ data: null, isLoading: false, error: message });
        return null;
      }
    },
    []
  );

  return { ...state, execute };
}

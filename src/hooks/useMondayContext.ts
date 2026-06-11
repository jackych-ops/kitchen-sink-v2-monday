import { useEffect, useState } from "react";
import monday from "@/services/monday";
import type { MondayContext } from "@/types/monday";

export function useMondayContext() {
  const [context, setContext] = useState<MondayContext>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    monday.get("context").then((res: any) => {
      setContext(res.data as MondayContext);
      setIsLoading(false);
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    monday.listen("context", (res: any) => {
      setContext(res.data as MondayContext);
    });
  }, []);

  return { context, isLoading };
}

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import monday from "@/services/monday";

export type BoardItem = { id: string; name: string; group: { id: string; title: string } };
export type BoardColumn = { id: string; title: string; type: string };
export type BoardGroup = { id: string; title: string };

type BoardDataContextValue = {
  boardId: string | null;
  items: BoardItem[];
  columns: BoardColumn[];
  groups: BoardGroup[];
  isLoading: boolean;
  error: string | null;
  refresh: () => void;
};

const BoardDataContext = createContext<BoardDataContextValue>({
  boardId: null,
  items: [],
  columns: [],
  groups: [],
  isLoading: false,
  error: null,
  refresh: () => {},
});

const QUERY = `query BoardData($boardId: ID!) {
  boards(ids: [$boardId]) {
    groups { id title }
    columns { id title type }
    items_page(limit: 50) {
      items { id name group { id title } }
    }
  }
}`;

export function BoardDataProvider({ children }: { children: ReactNode }) {
  const [boardId, setBoardId] = useState<string | null>(null);
  const [items, setItems] = useState<BoardItem[]>([]);
  const [columns, setColumns] = useState<BoardColumn[]>([]);
  const [groups, setGroups] = useState<BoardGroup[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBoardData = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const res: any = await monday.api(QUERY, { variables: { boardId: id } });
      if (res.errors?.length) {
        setError(res.errors[0].message);
        return;
      }
      const board = res.data?.boards?.[0];
      if (board) {
        setGroups(board.groups ?? []);
        setColumns(board.columns ?? []);
        setItems(board.items_page?.items ?? []);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    monday.get("context").then((res: any) => {
      const id = res.data?.boardId;
      if (id) {
        const strId = String(id);
        setBoardId(strId);
        fetchBoardData(strId);
      }
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    monday.listen("context", (res: any) => {
      const id = res.data?.boardId;
      if (id) {
        const strId = String(id);
        setBoardId(strId);
        fetchBoardData(strId);
      }
    });
  }, [fetchBoardData]);

  const refresh = useCallback(() => {
    if (boardId) fetchBoardData(boardId);
  }, [boardId, fetchBoardData]);

  return (
    <BoardDataContext.Provider value={{ boardId, items, columns, groups, isLoading, error, refresh }}>
      {children}
    </BoardDataContext.Provider>
  );
}

export function useBoardData() {
  return useContext(BoardDataContext);
}

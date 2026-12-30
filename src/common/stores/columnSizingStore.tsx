import { type ColumnSizingState, type Updater } from "@tanstack/react-table"
import { createJSONStorage, persist } from "zustand/middleware"
import { shallow } from "zustand/shallow"
import { createWithEqualityFn } from "zustand/traditional"
import { APP_COLUMN_SIZING } from "../constants/app"

type TableColumnSizing = Record<string, ColumnSizingState>

interface IColumnSizingStore {
  sizingByTable: TableColumnSizing
  setColumnSizing: (
    tableId: string,
    updater: Updater<ColumnSizingState>
  ) => void
  mergeColumnSizing: (tableId: string, defaults: ColumnSizingState) => void
}

export const useColumnSizingStore = createWithEqualityFn<IColumnSizingStore>()(
  persist(
    (set, get) => ({
      sizingByTable: {},
      setColumnSizing: (tableId, updater) => {
        const current = get().sizingByTable[tableId] ?? {}
        const next = typeof updater === "function" ? updater(current) : updater

        set({
          sizingByTable: {
            ...get().sizingByTable,
            [tableId]: next,
          },
        })
      },
      mergeColumnSizing: (tableId, defaults) => {
        const current = get().sizingByTable[tableId] ?? {}
        const next = { ...defaults, ...current }

        if (JSON.stringify(current) === JSON.stringify(next)) return

        set({
          sizingByTable: {
            ...get().sizingByTable,
            [tableId]: next,
          },
        })
      },
    }),
    {
      name: APP_COLUMN_SIZING,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ sizingByTable: state.sizingByTable }),
    }
  ),
  shallow
)

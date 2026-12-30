import { type SortingState, type Updater } from "@tanstack/react-table"
import { createJSONStorage, persist } from "zustand/middleware"
import { shallow } from "zustand/shallow"
import { createWithEqualityFn } from "zustand/traditional"
import { APP_COLUMN_SORTING } from "../constants/app"

type TableColumnSorting = Record<string, SortingState>

interface IColumnSortingStore {
  sortingByTable: TableColumnSorting
  setColumnSorting: (tableId: string, updater: Updater<SortingState>) => void
}

export const useColumnSortingStore =
  createWithEqualityFn<IColumnSortingStore>()(
    persist(
      (set, get) => ({
        sortingByTable: {},
        setColumnSorting: (tableId, updater) => {
          const current = get().sortingByTable[tableId] ?? []
          const next =
            typeof updater === "function" ? updater(current) : updater

          set({
            sortingByTable: {
              ...get().sortingByTable,
              [tableId]: next,
            },
          })
        },
      }),
      {
        name: APP_COLUMN_SORTING,
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ sortingByTable: state.sortingByTable }),
      }
    ),
    shallow
  )

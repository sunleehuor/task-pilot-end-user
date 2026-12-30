import { type Updater, type VisibilityState } from "@tanstack/react-table"
import { createJSONStorage, persist } from "zustand/middleware"
import { shallow } from "zustand/shallow"
import { createWithEqualityFn } from "zustand/traditional"
import { APP_COLUMN_VISIBILITY } from "../constants/app"

type TableColumnVisibility = Record<string, VisibilityState>

interface IColumnVisibilityStore {
  visibilityByTable: TableColumnVisibility
  setColumnVisibility: (
    tableId: string,
    updater: Updater<VisibilityState>
  ) => void
}

export const useColumnVisibilityStore =
  createWithEqualityFn<IColumnVisibilityStore>()(
    persist(
      (set, get) => ({
        visibilityByTable: {},
        setColumnVisibility: (tableId, updater) => {
          const current = get().visibilityByTable[tableId] ?? {}
          const next =
            typeof updater === "function" ? updater(current) : updater

          set({
            visibilityByTable: {
              ...get().visibilityByTable,
              [tableId]: next,
            },
          })
        },
      }),
      {
        name: APP_COLUMN_VISIBILITY,
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ visibilityByTable: state.visibilityByTable }),
      }
    ),
    shallow
  )

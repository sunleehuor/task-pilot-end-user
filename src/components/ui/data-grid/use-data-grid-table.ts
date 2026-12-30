"use client"

import {
  DATA_GRID_TABLE_IDS,
  type DataGridTableId,
} from "@/common/constants/dataGrid"
import { useColumnSizingStore } from "@/common/stores/columnSizingStore"
import { useColumnSortingStore } from "@/common/stores/columnSortingStore"
import { useColumnVisibilityStore } from "@/common/stores/columnVisibilityStore"
import {
  type ColumnSizingState,
  type SortingState,
  type TableOptions,
  type Updater,
  type VisibilityState,
  useReactTable,
} from "@tanstack/react-table"
import { useCallback, useEffect } from "react"
import { shallow } from "zustand/shallow"

const EMPTY_COLUMN_SIZING: ColumnSizingState = {}
const EMPTY_SORTING: SortingState = []
const EMPTY_VISIBILITY: VisibilityState = {}

export type UseDataGridTableOptions<TData extends object> =
  TableOptions<TData> & {
    /** Default widths for dynamic columns; saved user sizes take precedence. */
    dynamicColumnSizing?: ColumnSizingState
  }

export function useDataGridTable<TData extends object>(
  tableId: DataGridTableId,
  {
    dynamicColumnSizing,
    state,
    onColumnSizingChange,
    onSortingChange,
    onColumnVisibilityChange,
    defaultColumn,
    ...options
  }: UseDataGridTableOptions<TData>
) {
  const columnSizing = useColumnSizingStore(
    (store) => store.sizingByTable[tableId] ?? EMPTY_COLUMN_SIZING,
    shallow
  )
  const setColumnSizing = useColumnSizingStore((store) => store.setColumnSizing)
  const mergeColumnSizing = useColumnSizingStore(
    (store) => store.mergeColumnSizing
  )
  const sorting = useColumnSortingStore(
    (store) => store.sortingByTable[tableId] ?? EMPTY_SORTING,
    shallow
  )
  const setColumnSorting = useColumnSortingStore(
    (store) => store.setColumnSorting
  )
  const columnVisibility = useColumnVisibilityStore(
    (store) => store.visibilityByTable[tableId] ?? EMPTY_VISIBILITY,
    shallow
  )
  const setColumnVisibility = useColumnVisibilityStore(
    (store) => store.setColumnVisibility
  )

  useEffect(() => {
    if (!dynamicColumnSizing) return
    mergeColumnSizing(tableId, dynamicColumnSizing)
  }, [dynamicColumnSizing, mergeColumnSizing, tableId])

  const handleColumnSizingChange = useCallback(
    (updater: Updater<ColumnSizingState>) => {
      setColumnSizing(tableId, updater)
      onColumnSizingChange?.(updater)
    },
    [onColumnSizingChange, setColumnSizing, tableId]
  )

  const handleSortingChange = useCallback(
    (updater: Updater<SortingState>) => {
      setColumnSorting(tableId, updater)
      onSortingChange?.(updater)
    },
    [onSortingChange, setColumnSorting, tableId]
  )

  const handleColumnVisibilityChange = useCallback(
    (updater: Updater<VisibilityState>) => {
      setColumnVisibility(tableId, updater)
      onColumnVisibilityChange?.(updater)
    },
    [onColumnVisibilityChange, setColumnVisibility, tableId]
  )

  return useReactTable({
    ...options,
    defaultColumn: {
      enableSorting: true,
      ...defaultColumn,
    },
    state: {
      ...state,
      columnSizing,
      sorting,
      columnVisibility,
    },
    onColumnSizingChange: handleColumnSizingChange,
    onSortingChange: handleSortingChange,
    onColumnVisibilityChange: handleColumnVisibilityChange,
  })
}

export { DATA_GRID_TABLE_IDS }

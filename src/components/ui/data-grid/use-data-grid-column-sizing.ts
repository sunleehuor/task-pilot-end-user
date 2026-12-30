"use client"

import { useColumnSizingStore } from "@/common/stores/columnSizingStore"
import { type ColumnSizingState } from "@tanstack/react-table"

export function persistDataGridColumnSizing(
  tableId: string,
  sizing: ColumnSizingState
) {
  useColumnSizingStore.getState().setColumnSizing(tableId, sizing)
}

export const DATA_GRID_TABLE_IDS = {
  USERS: "users",
} as const

export type DataGridTableId =
  (typeof DATA_GRID_TABLE_IDS)[keyof typeof DATA_GRID_TABLE_IDS]

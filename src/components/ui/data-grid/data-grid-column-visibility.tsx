import { getColumnHeaderLabel } from "@/components/ui/data-grid/data-grid"
import { type Table } from "@tanstack/react-table"
import { type ReactElement } from "react"

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/common/libs/utils"
import { useTranslation } from "react-i18next"

function DataGridColumnVisibility<TData>({
  table,
  trigger,
  className,
}: {
  table: Table<TData>
  trigger: ReactElement<Record<string, unknown>>
  className?: string
}) {
  const { t } = useTranslation()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={trigger} />
      <DropdownMenuContent align="end" className={cn("min-w-37.5", className)}>
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-medium">
            {t("table.toggleColumns")}
          </DropdownMenuLabel>
          {table
            .getAllLeafColumns()
            .filter((column) => column.getCanHide())
            .map((column) => {
              return (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  className="capitalize"
                  checked={column.getIsVisible()}
                  onSelect={(event) => event.preventDefault()}
                  onCheckedChange={(value) => column.toggleVisibility(!!value)}
                >
                  {getColumnHeaderLabel(column)}
                </DropdownMenuCheckboxItem>
              )
            })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { DataGridColumnVisibility }

export interface IBaseResponse<TData> {
  success: boolean
  status: number
  message: string
  data: TData
  timestamp: Date
}

export interface IBaseResponseList<TData> extends IBaseResponse<TData> {
  meta: IMetaData
}

export interface IMetaData {
  currentPage: number
  pageSize: number
  totalPage: number
  totalItem: number
}

export interface IBaseListResponse extends IMetaData {}

export interface IBaseErrorResponse {
  success: boolean
  status: number
  error?: string
  message: string
  path: string
  timestamp: Date
}

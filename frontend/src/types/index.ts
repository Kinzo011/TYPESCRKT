

export interface UserEntity {
	name: string
	surname: string | null
	pets: string[]
	colors: string[]
}

export interface SignRequestBody {
	name: string
}

export interface CheckRequestBody {
	name: string
}

export interface CreateRequestBody {
	name: string
	surname: string
}

export interface PetRequestBody {
	index: number
	pet: string
}

export interface ColorsRequestBody {
	index: number
	colors: string[]
}

export interface IndexData {
	index: number
}

export interface UserData {
	index: number
	user: UserEntity
}

export interface CreateData {
	index: number
	user: UserEntity
	created: boolean
}

export interface SuccessResponse<T> {
	success: true
	data: T
}

export interface ErrorResponse {
	success: false
	error: string
}

export type ApiResponse<T> = SuccessResponse<T> | ErrorResponse

export type EndpointName = "sign" | "check" | "create" | "pet" | "colors"

export interface LogEntry {
	id: number
	endpoint: EndpointName
	ok: boolean
	message: string
	payload: unknown
	timestamp: string
}

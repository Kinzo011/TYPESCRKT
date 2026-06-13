import { apiClient } from "./client"
import {
	CheckRequestBody,
	ColorsRequestBody,
	CreateData,
	CreateRequestBody,
	IndexData,
	PetRequestBody,
	SignRequestBody,
	SuccessResponse,
	UserData,
} from "../types"

export const userApi = {
	async sign(body: SignRequestBody): Promise<IndexData> {
		const res = await apiClient.post<SuccessResponse<IndexData>>("/sign", body)
		return res.data.data
	},

	async check(body: CheckRequestBody): Promise<IndexData> {
		const res = await apiClient.post<SuccessResponse<IndexData>>("/check", body)
		return res.data.data
	},

	async create(body: CreateRequestBody): Promise<CreateData> {
		const res = await apiClient.post<SuccessResponse<CreateData>>(
			"/create",
			body,
		)
		return res.data.data
	},

	async addPet(body: PetRequestBody): Promise<UserData> {
		const res = await apiClient.post<SuccessResponse<UserData>>("/pet", body)
		return res.data.data
	},

	async addColors(body: ColorsRequestBody): Promise<UserData> {
		const res = await apiClient.post<SuccessResponse<UserData>>(
			"/colors",
			body,
		)
		return res.data.data
	},
}

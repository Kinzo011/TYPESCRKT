import axios, { AxiosInstance } from "axios"
import { ErrorResponse } from "../types"

const API_BASE_URL: string =
	import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000"

export const apiClient: AxiosInstance = axios.create({
	baseURL: API_BASE_URL,
	headers: { "Content-Type": "application/json" },
})

export const extractErrorMessage = (error: unknown): string => {
	if (axios.isAxiosError<ErrorResponse>(error)) {
		const data = error.response?.data
		if (data !== undefined && typeof data.error === "string") {
			return data.error
		}
		if (error.code === "ERR_NETWORK") {
			return "Сервер недоступен. Убедитесь, что бэкенд запущен."
		}
		return error.message
	}
	if (error instanceof Error) {
		return error.message
	}
	return "Неизвестная ошибка"
}

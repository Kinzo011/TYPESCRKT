import { Request, Response } from "express"
import { userStore } from "../data/store"
import {
	ApiResponse,
	CheckRequestBody,
	ColorsRequestBody,
	CreateData,
	CreateRequestBody,
	IndexData,
	PetRequestBody,
	SignRequestBody,
	UserData,
} from "../types"


const isNonEmptyString = (value: unknown): value is string =>
	typeof value === "string" && value.trim().length > 0

const isStringArray = (value: unknown): value is string[] =>
	Array.isArray(value) && value.every((item) => typeof item === "string")

export const sign = (
	req: Request<Record<string, never>, ApiResponse<IndexData>, SignRequestBody>,
	res: Response<ApiResponse<IndexData>>,
): void => {
	const { name } = req.body

	if (!isNonEmptyString(name)) {
		res.status(400).json({
			success: false,
			error: "Поле 'name' обязательно и должно быть непустой строкой",
		})
		return
	}

	if (userStore.findIndexByName(name) !== -1) {
		res.status(409).json({
			success: false,
			error: `Имя '${name.trim()}' уже занято. Имя должно быть уникальным`,
		})
		return
	}

	const index = userStore.add(name)
	res.status(201).json({ success: true, data: { index } })
}

export const check = (
	req: Request<Record<string, never>, ApiResponse<IndexData>, CheckRequestBody>,
	res: Response<ApiResponse<IndexData>>,
): void => {
	const { name } = req.body

	if (!isNonEmptyString(name)) {
		res.status(400).json({
			success: false,
			error: "Поле 'name' обязательно и должно быть непустой строкой",
		})
		return
	}

	const index = userStore.findIndexByName(name)
	if (index === -1) {
		res.status(404).json({
			success: false,
			error: `Имя '${name.trim()}' не найдено в массиве`,
		})
		return
	}

	res.status(200).json({ success: true, data: { index } })
}

export const create = (
	req: Request<Record<string, never>, ApiResponse<CreateData>, CreateRequestBody>,
	res: Response<ApiResponse<CreateData>>,
): void => {
	const { name, surname } = req.body

	if (!isNonEmptyString(name) || !isNonEmptyString(surname)) {
		res.status(400).json({
			success: false,
			error: "Поля 'name' и 'surname' обязательны и должны быть непустыми строками",
		})
		return
	}

	const existingIndex = userStore.findIndexByName(name)

	if (existingIndex !== -1) {
		userStore.setSurname(existingIndex, surname)
		const user = userStore.getByIndex(existingIndex)
		if (user === undefined) {
			res.status(500).json({ success: false, error: "Внутренняя ошибка хранилища" })
			return
		}
		res.status(200).json({
			success: true,
			data: { index: existingIndex, user, created: false },
		})
		return
	}

	const index = userStore.add(name, surname)
	const user = userStore.getByIndex(index)
	if (user === undefined) {
		res.status(500).json({ success: false, error: "Внутренняя ошибка хранилища" })
		return
	}
	res.status(201).json({ success: true, data: { index, user, created: true } })
}


export const addPet = (
	req: Request<Record<string, never>, ApiResponse<UserData>, PetRequestBody>,
	res: Response<ApiResponse<UserData>>,
): void => {
	const { index, pet } = req.body

	if (typeof index !== "number" || !userStore.isValidIndex(index)) {
		res.status(400).json({
			success: false,
			error: "Поле 'index' обязательно и должно быть существующим порядковым номером",
		})
		return
	}

	if (!isNonEmptyString(pet)) {
		res.status(400).json({
			success: false,
			error: "Поле 'pet' обязательно и должно быть непустой строкой",
		})
		return
	}

	userStore.addPet(index, pet)
	const user = userStore.getByIndex(index)
	if (user === undefined) {
		res.status(500).json({ success: false, error: "Внутренняя ошибка хранилища" })
		return
	}
	res.status(200).json({ success: true, data: { index, user } })
}


export const addColors = (
	req: Request<Record<string, never>, ApiResponse<UserData>, ColorsRequestBody>,
	res: Response<ApiResponse<UserData>>,
): void => {
	const { index, colors } = req.body

	if (typeof index !== "number" || !userStore.isValidIndex(index)) {
		res.status(400).json({
			success: false,
			error: "Поле 'index' обязательно и должно быть существующим порядковым номером",
		})
		return
	}

	if (!isStringArray(colors) || colors.length === 0) {
		res.status(400).json({
			success: false,
			error: "Поле 'colors' обязательно и должно быть непустым массивом строк",
		})
		return
	}

	const cleaned = colors.filter((color) => color.trim().length > 0)
	if (cleaned.length === 0) {
		res.status(400).json({
			success: false,
			error: "Массив 'colors' не содержит ни одного непустого цвета",
		})
		return
	}

	userStore.addColors(index, cleaned)
	const user = userStore.getByIndex(index)
	if (user === undefined) {
		res.status(500).json({ success: false, error: "Внутренняя ошибка хранилища" })
		return
	}
	res.status(200).json({ success: true, data: { index, user } })
}

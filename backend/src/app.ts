import cors from "cors"
import express, { Express, Request, Response } from "express"
import { userRouter } from "./routes/userRoutes"

export const createApp = (): Express => {
	const app: Express = express()

	app.use(cors())
	app.use(express.json())

	app.get("/", (_req: Request, res: Response): void => {
		res.json({ success: true, data: { status: "ok" } })
	})

	app.use("/", userRouter)

	app.use((_req: Request, res: Response): void => {
		res.status(404).json({ success: false, error: "Маршрут не найден" })
	})

	return app
}

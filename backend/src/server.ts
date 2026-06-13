import { createApp } from "./app"

const PORT: number = Number(process.env.PORT) || 4000

const app = createApp()

app.listen(PORT, () => {

	console.log(`Backend is running on http://localhost:${PORT}`)
})

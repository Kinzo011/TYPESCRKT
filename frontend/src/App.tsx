import { useState } from "react"
import { extractErrorMessage } from "./api/client"
import { userApi } from "./api/userApi"
import { EndpointName, LogEntry } from "./types"

let logIdCounter = 0

export const App = (): JSX.Element => {
	const [signName, setSignName] = useState<string>("")
	const [checkName, setCheckName] = useState<string>("")
	const [createName, setCreateName] = useState<string>("")
	const [createSurname, setCreateSurname] = useState<string>("")
	const [petIndex, setPetIndex] = useState<string>("")
	const [petName, setPetName] = useState<string>("")
	const [colorsIndex, setColorsIndex] = useState<string>("")
	const [colorsValue, setColorsValue] = useState<string>("")

	const [log, setLog] = useState<LogEntry[]>([])
	const [loading, setLoading] = useState<EndpointName | null>(null)

	const pushLog = (
		endpoint: EndpointName,
		ok: boolean,
		message: string,
		payload: unknown,
	): void => {
		logIdCounter += 1
		const entry: LogEntry = {
			id: logIdCounter,
			endpoint,
			ok,
			message,
			payload,
			timestamp: new Date().toLocaleTimeString(),
		}
		setLog((prev) => [entry, ...prev])
	}

	const run = async (
		endpoint: EndpointName,
		action: () => Promise<{ message: string; payload: unknown }>,
	): Promise<void> => {
		setLoading(endpoint)
		try {
			const { message, payload } = await action()
			pushLog(endpoint, true, message, payload)
		} catch (error: unknown) {
			pushLog(endpoint, false, extractErrorMessage(error), null)
		} finally {
			setLoading(null)
		}
	}

	const handleSign = (): Promise<void> =>
		run("sign", async () => {
			const data = await userApi.sign({ name: signName })
			return {
				message: `Имя сохранено. Ваш порядковый номер: ${data.index}`,
				payload: data,
			}
		})

	const handleCheck = (): Promise<void> =>
		run("check", async () => {
			const data = await userApi.check({ name: checkName })
			return {
				message: `Имя найдено. Порядковый номер: ${data.index}`,
				payload: data,
			}
		})

	const handleCreate = (): Promise<void> =>
		run("create", async () => {
			const data = await userApi.create({
				name: createName,
				surname: createSurname,
			})
			return {
				message: data.created
					? `Создан новый объект (номер ${data.index})`
					: `Фамилия добавлена к существующему объекту (номер ${data.index})`,
				payload: data,
			}
		})

	const handlePet = (): Promise<void> =>
		run("pet", async () => {
			const data = await userApi.addPet({
				index: Number(petIndex),
				pet: petName,
			})
			return {
				message: `Животное добавлено. Всего у объекта: ${data.user.pets.length}`,
				payload: data,
			}
		})

	const handleColors = (): Promise<void> =>
		run("colors", async () => {
			const colors = colorsValue
				.split(",")
				.map((color) => color.trim())
				.filter((color) => color.length > 0)
			const data = await userApi.addColors({
				index: Number(colorsIndex),
				colors,
			})
			return {
				message: `Цвета добавлены. Всего у объекта: ${data.user.colors.length}`,
				payload: data,
			}
		})

	const isBusy = (endpoint: EndpointName): boolean => loading === endpoint

	return (
		<div className="page">
			<h1>Fullstack Task — клиент</h1>
			<p className="subtitle">
				Каждая кнопка обращается к своему эндпоинту. Ответы сервера
				отображаются справа.
			</p>

			<div className="layout">
				<div className="panels">
					<section className="panel">
						<h2>/sign</h2>
						<p>Отправить имя и получить порядковый номер.</p>
						<input
							value={signName}
							onChange={(e) => setSignName(e.target.value)}
							placeholder="Имя"
						/>
						<button onClick={handleSign} disabled={isBusy("sign")}>
							{isBusy("sign") ? "..." : "Отправить /sign"}
						</button>
					</section>

					<section className="panel">
						<h2>/check</h2>
						<p>Проверить, есть ли имя, и получить его номер.</p>
						<input
							value={checkName}
							onChange={(e) => setCheckName(e.target.value)}
							placeholder="Имя"
						/>
						<button onClick={handleCheck} disabled={isBusy("check")}>
							{isBusy("check") ? "..." : "Отправить /check"}
						</button>
					</section>

					<section className="panel">
						<h2>/create</h2>
						<p>Имя + фамилия. Если имя есть — добавит фамилию.</p>
						<input
							value={createName}
							onChange={(e) => setCreateName(e.target.value)}
							placeholder="Имя"
						/>
						<input
							value={createSurname}
							onChange={(e) => setCreateSurname(e.target.value)}
							placeholder="Фамилия"
						/>
						<button onClick={handleCreate} disabled={isBusy("create")}>
							{isBusy("create") ? "..." : "Отправить /create"}
						</button>
					</section>

					<section className="panel">
						<h2>/pet</h2>
						<p>Порядковый номер + животное.</p>
						<input
							value={petIndex}
							onChange={(e) => setPetIndex(e.target.value)}
							placeholder="Номер (index)"
							type="number"
						/>
						<input
							value={petName}
							onChange={(e) => setPetName(e.target.value)}
							placeholder="Животное"
						/>
						<button onClick={handlePet} disabled={isBusy("pet")}>
							{isBusy("pet") ? "..." : "Отправить /pet"}
						</button>
					</section>

					<section className="panel">
						<h2>/colors</h2>
						<p>Порядковый номер + цвета через запятую.</p>
						<input
							value={colorsIndex}
							onChange={(e) => setColorsIndex(e.target.value)}
							placeholder="Номер (index)"
							type="number"
						/>
						<input
							value={colorsValue}
							onChange={(e) => setColorsValue(e.target.value)}
							placeholder="например: красный, синий"
						/>
						<button onClick={handleColors} disabled={isBusy("colors")}>
							{isBusy("colors") ? "..." : "Отправить /colors"}
						</button>
					</section>
				</div>

				<div className="results">
					<h2>Ответы сервера</h2>
					{log.length === 0 ? (
						<p className="empty">Пока нет запросов.</p>
					) : (
						<ul className="log">
							{log.map((entry) => (
								<li
									key={entry.id}
									className={entry.ok ? "log-item ok" : "log-item error"}
								>
									<div className="log-head">
										<span className="badge">/{entry.endpoint}</span>
										<span className="time">{entry.timestamp}</span>
									</div>
									<div className="log-message">{entry.message}</div>
									{entry.payload !== null && (
										<pre>{JSON.stringify(entry.payload, null, 2)}</pre>
									)}
								</li>
							))}
						</ul>
					)}
				</div>
			</div>
		</div>
	)
}

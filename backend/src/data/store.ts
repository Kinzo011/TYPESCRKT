import { UserEntity } from "../types"

class UserStore {
	private readonly users: UserEntity[] = []

	public getAll(): ReadonlyArray<UserEntity> {
		return this.users
	}

	public size(): number {
		return this.users.length
	}

	public findIndexByName(name: string): number {
		const normalized = name.trim().toLowerCase()
		return this.users.findIndex(
			(user) => user.name.toLowerCase() === normalized,
		)
	}

	public getByIndex(index: number): UserEntity | undefined {
		return this.users[index]
	}

	public isValidIndex(index: number): boolean {
		return Number.isInteger(index) && index >= 0 && index < this.users.length
	}

	public add(name: string, surname: string | null = null): number {
		const entity: UserEntity = {
			name: name.trim(),
			surname: surname === null ? null : surname.trim(),
			pets: [],
			colors: [],
		}
		this.users.push(entity)
		return this.users.length - 1
	}

	public setSurname(index: number, surname: string): void {
		const entity = this.users[index]
		if (entity !== undefined) {
			entity.surname = surname.trim()
		}
	}

	public addPet(index: number, pet: string): void {
		const entity = this.users[index]
		if (entity !== undefined) {
			entity.pets.push(pet.trim())
		}
	}

	public addColors(index: number, colors: string[]): void {
		const entity = this.users[index]
		if (entity !== undefined) {
			for (const color of colors) {
				entity.colors.push(color.trim())
			}
		}
	}
}

export const userStore = new UserStore()

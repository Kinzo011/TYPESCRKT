import { Router } from "express"
import {
	addColors,
	addPet,
	check,
	create,
	sign,
} from "../controllers/userController"

export const userRouter: Router = Router()

userRouter.post("/sign", sign)
userRouter.post("/check", check)
userRouter.post("/create", create)
userRouter.post("/pet", addPet)
userRouter.post("/colors", addColors)

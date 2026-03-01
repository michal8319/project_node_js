// אחראי על הניתובים בלבד

import express from 'express'
import { getUsers, getUser, updateUser, addUser, deleteUser } from "../controllers/user.controllers.js";

const router = express.Router()

router.get('/', getUsers)
router.get('/:id', getUser)
router.put('/:id', updateUser)
router.post('/', addUser)
router.delete('/:id', deleteUser)

export default router

// route -> controller -> service -> model
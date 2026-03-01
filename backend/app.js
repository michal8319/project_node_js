import express from 'express'
import usersRouter from './routes/user.routes.js'
import coursesRouter from './routes/cours.routes.js'
import cors from 'cors'
import { logger } from './middlewares/logger.middlewares.js'

const server = express()

server.use(cors())

server.use(express.json())

server.use(logger)

server.use('/users',  usersRouter)
server.use('/courses', coursesRouter)

// server.use('/items', itemsRouter)

export default server
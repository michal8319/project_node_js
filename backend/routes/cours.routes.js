// אחראי על הניתובים בלבד

import express from 'express'
import { getCourses, getCours, updateCours, addCours, deleteCours } from "../controllers/cours.controllers.js";

const router = express.Router()

router.get('/', getCourses)
router.get('/:id', getCours)
router.put('/:id', updateCours)
router.post('/', addCours)
router.delete('/:id', deleteCours)

export default router

// route -> controller -> service -> model
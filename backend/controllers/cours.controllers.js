// אחראי על הבקשה והתשובה של קריאת הAPI

import { getAllCourses, getCoursById, updateDataOfCours, createCours, removeCours } from "../services/courses.services.js"

// export async function getCourses(req, res) {    
//     try {
//         const users = await getAllCourses()
//         if(courses)
//             res.json(courses)
//         else
//             res.send('Nothing Courses')
//     } catch (err) {
//         res.status(500).send(err)
//      }
// }
export async function getCourses(req, res) {    
    try {
        const courses = await getAllCourses(); // כאן שינינו את המשתנה ל־courses
        if (courses && courses.length > 0)
            res.json(courses);
        else
            res.json([]); // תמיד מחזירים מערך
    } catch (err) {
        console.error("Error in getCourses:", err);
        res.status(500).json({ error: "Server error while fetching courses" });
    }
}


export async function getCours(req, res) {
    try {
        const id = req.params.id
        res.json(await getCoursById(id))
    } catch (err) {
        res.status(500).json(err)
    }
}

export async function updateCours(req, res) {
    try {
        const id = req.params.id
        const body = req.body
        await updateDataOfCours(id, body)
        res.send('Student updated')
    } catch (err) {
        res.status(500).send(`Error: ${ err.message }`)
    }
}

export async function addCours(req, res) {
    try {
        const body = req.body
        await createCours(body)
        res.send('Student created')
    } catch (err) {
        res.status(500).send(`Error: ${ err.message }`)
    }
}

export async function deleteCours(req, res) {
    try {
        const id = req.params.id
        await removeCours(id)
        res.status(200)
        res.send('Student deleted')
    } catch (err) {
        res.status(500).send(`Error: ${ err.message }`)
    }
} 
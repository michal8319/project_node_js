// אחראי על כל הלוגיקה

import Cours from "../models/Courses.models.js";

export async function getAllCourses() {
    console.log('getAllCourses');

    return await Cours.find()
}

export async function getCoursById(id) {
   console.log( 'getCoursByI');
    return await Cours.findById(id)
}

export async function updateDataOfCours(id, cours) {
 
    console.log( 'updateDataOfCours');

    return await Cours.findByIdAndUpdate(id, cours, { new: true })
}


export async function createCours(cours) {
    console.log('createCours')
    return await Cours.create(cours)
}

export async function removeCours(id) {
    console.log('removeCours')

    return await Cours.findByIdAndDelete(id)
}
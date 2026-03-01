import { Schema, model } from 'mongoose'
    const coursesSchema = new Schema({
        name: {
            type: String,
            required: true,
            minlength: 2,
            unique: true,
            validate: {
                validator: v => /^[\u0590-\u05FF\s]+$/.test(v),
                message: 'שם לא חוקי'
            }
        },
        description: String,
        lecturer: String,
        topic: String,
        price: Number
    }, {
        timestamps: true
    })

    const Cours = model('courses', coursesSchema)


export default Cours
import { Schema, model } from 'mongoose'

    const usersSchema = new Schema({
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
        adress: String,
        category: String,
        age: Number
    }, {
        timestamps: true
    })

    const User = model('users', usersSchema)

    


export default User

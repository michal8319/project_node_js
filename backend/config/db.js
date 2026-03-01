import { connect } from "mongoose"

export const connectDB = async () => {
    try{
        await connect("mongodb+srv://everyone:1234@node-proj.7xa8lhp.mongodb.net/Ayala-Michal")
        console.log('server conected');       
    } catch {
        console.log('failed');       
    }
}
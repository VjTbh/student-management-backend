import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
    username : {
        type: String,
        required: true,
        unique: true,
    },
    password : {
        type: String,
        required: true,
        minlength: 6,
    }
},
    {timestamps: true}
)

const Admin = mongoose.model("admin", adminSchema)

export default Admin
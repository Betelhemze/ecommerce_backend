import mongoose from "mongoose"
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        unique: true,
        required: true,
    
    },
    password: {
        type: String,
        required: true,
        minlength:6,

    },
    role: {
        type: String,
        enum: ["customer","admin"],
        default:  "customer",

    },
},
{timestamps: true}
)

// hash password before saving
userSchema.pre("save", async function(){
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);


});
//compare password with hashed password
userSchema.method.comparePasword = async function(password){
    return await bcrypt.compare(password, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;

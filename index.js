
const mongoose = require('mongoose');
const express = require('express');
const cors = require("cors");

const app = express();
mongoose.connect('mongodb://localhost:27017/db', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('Connected to  database');
}).catch((err) => {
    console.log('Error connecting to database', err);
});
function list() {
    return this.find();
}
function edit(id, data) {
    return this.findByIdAndUpdate(id, data, { new: true });
}
function deleteById(id) {
    return this.findByIdAndDelete(id);
}
function add(data) { 
    const employee = new this(data);
    return employee.save();
}
function searchbyname(name) { 
    return this.find({ name: { $regex: name, $options: 'i' } });
}
const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: { 
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },

});

const EmployeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    department: {
        type: String,
        required: true,
    },
    salary: {
        type: Number,
        required: true,
    },  
    joiningDate: {
        type: Date,
        required: true,
    },

});
const departmentSchema = new mongoose.Schema({
    name: {
        type: String, 
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
});

UserSchema.method(userMethods);
const User = mongoose.model('users', UserSchema);
const Employee = mongoose.model('employees', EmployeeSchema);
const Department = mongoose.model('departments', departmentSchema);

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:3000' 
}));

app.get("/", (req, resp) => {
    resp.send("App is working");
});

app.post("/register", async (req, resp) => {
    try {
        const user = new User(req.body);
        let result = await user.save();
        if (result) {
            delete result.password; 
            resp.status(201).send(result); 
        } else {
            console.log("User already registered");
            resp.status(400).send("User already registered");
        }
    } catch (e) {
        resp.status(500).send({ message: "Something went wrong", error: e.message });
    }
});
app.listen(5000, () => {
    console.log("App is running on port 5000");
});
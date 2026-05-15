const mongoose = require('mongoose');
const express = require('express');
const cors = require("cors");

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

const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(

    {

        title: {

            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 100

        },

        description: {

            type: String,
            required: true,
            trim: true,
            maxlength: 500

        },

        dueDate: {

            type: Date,
            required: true

        },

        completed: {

            type: Boolean,
            default: false

        }

    },

    {
        timestamps: true
    }

);

module.exports =
    mongoose.model(
        "Task",
        taskSchema
    );
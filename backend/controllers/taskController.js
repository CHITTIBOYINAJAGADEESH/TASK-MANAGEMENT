const Task = require("../models/Task");


//GET ALL TASKS

const getTasks = async(req, res) => {

    try {

        const tasks = await Task.find()
            .sort({ createdAt: -1 });

        res.status(200).json({

            success: true,
            message: "Tasks fetched successfully",
            data: tasks

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


//CREATE TASK

const createTask = async(req, res) => {

    try {

        const { title, description, dueDate } = req.body;

        const task = await Task.create({

            title,
            description,
            dueDate

        });

        res.status(201).json({

            success: true,
            message: "Task created successfully",
            data: task

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


//UPDATE TASK

const updateTask = async(req, res) => {

    try {

        const task = await Task.findById(
            req.params.id
        );

        if (!task) {

            return res.status(404).json({

                success: false,
                message: "Task not found"

            });

        }


        const updatedTask =

            await Task.findByIdAndUpdate(

                req.params.id,

                { $set: req.body },

                {
                    new: true,
                    runValidators: true
                }

            );


        res.status(200).json({

            success: true,
            message: "Task updated successfully",
            data: updatedTask

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


//DELETE TASK

const deleteTask = async(req, res) => {

    try {

        const task = await Task.findById(
            req.params.id
        );

        if (!task) {

            return res.status(404).json({

                success: false,
                message: "Task not found"

            });

        }

        await task.deleteOne();

        res.status(200).json({

            success: true,
            message: "Task deleted successfully"

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


module.exports = {

    getTasks,
    createTask,
    updateTask,
    deleteTask

};
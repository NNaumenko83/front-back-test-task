const taskService = require("../service/task-service")

const addTask = async (req, res) => { 
    const taskData = req.body;
    const newTask = await taskService.createTask(taskData);
    res.status(201).json(newTask);
};

module.exports = addTask;

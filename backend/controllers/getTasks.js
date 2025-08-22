const ctrlWrapper = require("../helpers/ctrlWrapper");
const taskService = require("../service/task-service");

const getTasks = async (req, res) => { 
    const tasks = await taskService.getTasks();
    res.status(200).json(tasks);
};

module.exports = ctrlWrapper(getTasks);

const { Task } = require("../models");

class TaskService { 
    async createTask(data) {
        const newTask = await Task.create(data);
        return newTask;
    }

    async getTasks() { 
        const tasks = await Task.find();
        return tasks;
    }
}

module.exports = new TaskService();

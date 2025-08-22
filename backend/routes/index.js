const taskRouter = require("./tasks")

module.exports = function routes(app) {
    app.use("/api/tasks", taskRouter);
};

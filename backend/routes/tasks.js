const { addTask, getTasks } = require("../controllers");
const router = require("express").Router();

router.post("/", addTask);
router.get("/", getTasks);

module.exports = router;
const { Schema, model } = require("mongoose")


const SchemaTask = new Schema(
    {
        title: {
            type: String,
            required: true
        }
    },
    {
        versionKey: false,
        timestamps: true
    }
)

module.exports = model("Task", SchemaTask)

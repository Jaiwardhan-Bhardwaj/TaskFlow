const Task = require('../models/task')
const User = require('../models/user')

async function HandleCreateTask(req, res) {
    try {
        const body = req.body
        const user = await User.findOne({ email: req.user.email })
        if (!body || !body.title)
            return res.status(400).json({ "msg": "title required" })
        const result = await Task.create({
            title: body.title,
            description: body.description,
            user: user.id,
            completed: body.completed,
            priority: body.priority,
            dueDate: body.dueDate
        })
        return res.end()
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ err: "Server error" })
    }
}
async function HandleSearch(req, res) {
    try {

        const title = req.query.title;
        const user = await User.findOne({
            email: req.user.email
        });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const tasks = await Task.find({
            user: user._id,
            title: { $regex: title, $options: "i" }
        });
        return res.status(200).json(tasks);
    } catch (err) {
        console.log(err)
        return res.status(500).json({ err: "Server error" })
    }
}
async function HandleFetchTask(req, res) {
    try {
        const user = await User.findOne({ email: req.user.email })
        const tasks = await Task.find({ user: user })
        return res.status(200).json(tasks)
        return res.redirect('https://taskflow-frontend-48j0.onrender.com/Dashboard')
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ err: "Server error" })
    }
}


async function HandleEditTask(req, res) {
    try {
        const id = req.params.id;
        const task = await Task.findOneAndDelete({ _id: id })
        return res.status(200).json(task)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ err: "Server error" })
    }
}
async function HandleDeleteTask(req, res) {
    try {
        const id = req.params.id;
        const task = await Task.findOneAndDelete({ _id: id })
        return res.status(200).json(task)
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ err: "Server error" })
    }
}
async function HandleCheckbox(req, res) {
    try {
        const id = req.params.id;
        const task = await Task.findOneAndUpdate({ _id: id }, [
            {
                $set: {
                    completed: { $not: "$completed" }
                }
            }
        ], { updatePipeline: true, new: true })

        return res.status(200).json(task);
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ err: "Server error" })
    }
}

module.exports = { HandleCreateTask, HandleFetchTask, HandleEditTask, HandleDeleteTask, HandleCheckbox, HandleSearch }

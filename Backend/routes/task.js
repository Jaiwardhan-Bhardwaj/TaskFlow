const Task = require('../models/task')
const express = require('express')
const { HandleCreateTask, HandleFetchTask, HandleEditTask, HandleDeleteTask, HandleCheckbox,HandleSearch  } = require('../controllers/task')
const route = express.Router()
route.post('/', HandleCreateTask)
route.get('/alltasks', HandleFetchTask)

route.get("/search", HandleSearch);
route.patch('/:id', HandleEditTask)
route.delete('/:id', HandleDeleteTask)
route.patch('/checkbox/:id',HandleCheckbox)



module.exports = route
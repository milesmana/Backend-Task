const taskService = require("../services/taskService");

exports.getAllTasks = async (req, res) => {
    try {
        const tasks = await taskService.getAllTasks();
        res.json({ data: tasks });
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data" });
    }
};

exports.createTask = async (req, res) => {
    try {
        const result = await taskService.createTask(req.body.task);

        res.status(201).json(result);
    } catch (err) {
        res.status(500).json({ message: "Gagal menambahkan task" });
    }
};

exports.updateTask = async (req, res) => {
    try {
        const updated = await taskService.updateTask(req.params.id, req.body);
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: "Gagal update data" });
    }
};

exports.deleteTask = async (req, res) => {
    try {
        await taskService.deleteTask(req.params.id);
        res.json({ message: "Task dihapus" });
    } catch (error) {
        res.status(500).json({ message: "Gagal hapus data" });
    }
};

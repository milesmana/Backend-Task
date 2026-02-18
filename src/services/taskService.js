const prisma = require("../lib/prisma");

exports.getAllTasks = async () => {
    return await prisma.task.findMany();
};

exports.createTask = async (taskText) => {
    return prisma.task.create({
        data: {
            task: taskText,
            status: "Pending"
        }
    });
};

exports.updateTask = async (id, data) => {
    return await prisma.task.update({
        where: { id: Number(id)},
        data
    });
};

exports.deleteTask = async (id) => {
    return await prisma.task.delete({
        where: { id: Number(id)}
    });
};
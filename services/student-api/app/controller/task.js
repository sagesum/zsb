const { Controller } = require('egg');

class TaskController extends Controller {
    async list() {
        const { ctx } = this;
        const { studentId } = ctx.query;
        if (typeof studentId !== 'string' || !studentId.trim() || studentId.length > 32) {
            ctx.throw(400, '请选择学生');
        }

        const tasks = await ctx.service.task.listByStudentId(studentId);
        ctx.body = { tasks };
    }
}

module.exports = TaskController;

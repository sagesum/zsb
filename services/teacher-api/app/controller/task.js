const { Controller } = require('egg');
class TaskController extends Controller {
    async create() {
        const { teacherId, studentId, title, content } = this.ctx.request.body;
        if (typeof teacherId !== 'string' || !teacherId.trim() ||
            typeof studentId !== 'string' || !studentId.trim() ||
            typeof title !== 'string' || !title.trim() || title.trim().length > 100 ||
            typeof content !== 'string' || !content.trim() || content.trim().length > 2000) {
            this.ctx.throw(400, '请选择老师和学生，并填写有效的任务标题和内容');
        }

        const id = await this.ctx.service.task.create(
            teacherId, studentId, title.trim(), content.trim()
        );

        if (id === null) {
            this.ctx.throw(400, '老师或学生无效');
        }

        this.ctx.status = 201;
        this.ctx.body = { id };
    }
    async list() {
        const teacherId = this.ctx.query.teacherId;
        const tasks = await this.ctx.service.task.listByTeacherId(teacherId);
        this.ctx.body = { tasks };

    }
}
module.exports = TaskController;

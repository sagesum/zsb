const { Controller } = require('egg');

const teachers = [
    { id: 'li', name: '李老师' },
    { id: 'wang', name: '王老师' },
];

const students = [
    { id: 'lin', name: '林小雨' },
    { id: 'chen', name: '陈子航' },
    { id: 'zhou', name: '周晓晨' },
];

class TaskController extends Controller {
    async profiles() {
        this.ctx.body = { teachers, students, csrfToken: this.ctx.csrf };
    }

    async list() {
        const { ctx } = this;
        const { teacherId, studentId } = ctx.query;
        if (teacherId ? studentId || !teachers.some(person => person.id === teacherId)
            : !students.some(person => person.id === studentId)) {
            ctx.throw(400, '请选择一个测试老师或学生');
        }
        const tasks = await ctx.service.task.list({ teacherId, studentId });
        ctx.body = { tasks };
    }

    async create() {
        const { ctx } = this;
        const { teacherId, studentId, title, content } = ctx.request.body || {};
        const teacher = teachers.find(person => person.id === teacherId);
        const student = students.find(person => person.id === studentId);
        if (!teacher || !student) ctx.throw(400, '请选择布置老师和接收学生');
        if (typeof title !== 'string' || !title.trim() || title.trim().length > 100 ||
            typeof content !== 'string' || !content.trim() || content.trim().length > 2000) {
            ctx.throw(400, '请填写任务标题和内容');
        }

        const id = await ctx.service.task.create({
            teacher, student, title: title.trim(), content: content.trim(),
        });
        ctx.status = 201;
        ctx.body = { id };
    }
}

module.exports = TaskController;

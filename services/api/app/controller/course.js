const { Controller } = require('egg');

class CourseController extends Controller {
    async list() {
        const courses = await this.ctx.service.course.list();
        this.ctx.body = { courses };
    }

    async detail() {
        const id = Number(this.ctx.params.id);
        if (!/^[1-9]\d*$/.test(this.ctx.params.id) || id > 4294967295) {
            this.ctx.throw(400, '课程 ID 无效');
        }

        const course = await this.ctx.service.course.detail(id);
        if (!course) {
            this.ctx.throw(404, '课程不存在');
        }

        this.ctx.body = { course };
    }
}
module.exports = CourseController;

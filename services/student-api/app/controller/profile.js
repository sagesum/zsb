const { Controller } = require('egg');

class ProfileController extends Controller {
    async listStudents() {
        const students = await this.ctx.service.profile.listStudents();
        this.ctx.body = { students };
    }
}

module.exports = ProfileController;

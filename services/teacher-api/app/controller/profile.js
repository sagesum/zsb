const { Controller } = require('egg');
class ProfileController extends Controller {
    async list() {
        const { teachers, students } = await this.ctx.service.profile.list();
        this.ctx.body = { teachers, students, csrfToken: this.ctx.csrf };
    }
}

module.exports = ProfileController;

const { Service } = require('egg');
const pool = require('../../lib/db');

class ProfileService extends Service {
    async list() {
        const [ rows ] = await pool.execute(
            'SELECT id, name, role FROM demo_profiles ORDER BY id'
        );

        const teachers = rows
            .filter(row => row.role === 'teacher')
            .map(({ id, name }) => ({ id, name }));

        const students = rows
            .filter(row => row.role === 'student')
            .map(({ id, name }) => ({ id, name }));

        return { teachers, students };
    }
}
module.exports = ProfileService;

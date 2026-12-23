const { Service } = require('egg');
const pool = require('../../lib/db');

class ProfileService extends Service {
    async listStudents() {
        const [ rows ] = await pool.execute(
            'SELECT id, name FROM demo_profiles WHERE role = ? ORDER BY id',
            [ 'student' ]
        );
        return rows;
    }
}

module.exports = ProfileService;

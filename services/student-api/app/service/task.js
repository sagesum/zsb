const { Service } = require('egg');
const pool = require('../../lib/db');

class TaskService extends Service {
    async listByStudentId(studentId) {
        const [ rows ] = await pool.execute(
            `SELECT id, teacher_name AS teacherName, title, content
             FROM learning_tasks
             WHERE student_id = ?
             ORDER BY id DESC`,
            [ studentId ]
        );

        return rows;
    }
}

module.exports = TaskService;

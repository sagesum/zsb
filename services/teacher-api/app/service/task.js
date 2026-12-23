const { Service } = require('egg');
const pool = require('../../lib/db');

class TaskService extends Service {
    async create(teacherId, studentId, title, content) {
        const [ result ] = await pool.execute(
            `INSERT INTO learning_tasks (teacher_id, teacher_name, student_id, student_name, title, content)
            SELECT teacher.id, teacher.name, student.id, student.name, ?, ?
            FROM demo_profiles AS teacher
            JOIN demo_profiles AS student ON student.id = ? AND student.role = 'student'
            WHERE teacher.id = ? AND teacher.role = 'teacher'`,
            [ title, content, studentId, teacherId ]
        );

        return result.affectedRows === 1 ? result.insertId : null;
    }
    async listByTeacherId(teacherId) {
        const [ tasks ] = await pool.execute(
            `SELECT id, title, student_name AS studentName, content
            FROM learning_tasks
            WHERE teacher_id = ?
            ORDER BY id DESC;`,
            [ teacherId ]
        );
        return tasks;
    }
}
module.exports = TaskService;

const { Service } = require('egg');
const pool = require('../../lib/db');

class TaskService extends Service {
    async list({ teacherId, studentId }) {
        const filter = teacherId ? 'teacher_id = ?' : 'student_id = ?';
        const [ rows ] = await pool.execute(
            `SELECT id, teacher_name AS teacherName, student_name AS studentName, title, content,
                    created_at AS createdAt
            FROM learning_tasks WHERE ${filter} ORDER BY id DESC`,
            [ teacherId || studentId ]
        );
        return rows;
    }

    async create({ teacher, student, title, content }) {
        const [ result ] = await pool.execute(
            'INSERT INTO learning_tasks (teacher_id, teacher_name, student_id, student_name, title, content) VALUES (?, ?, ?, ?, ?, ?)',
            [ teacher.id, teacher.name, student.id, student.name, title, content ]
        );
        return result.insertId;
    }
}

module.exports = TaskService;

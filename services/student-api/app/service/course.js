const { Service } = require('egg');
const pool = require('../../lib/db');

class CourseService extends Service {
    async list() {
        const [ rows ] = await pool.execute(
            'SELECT c.id, c.name, d.summary FROM courses c LEFT JOIN course_details d ON d.course_id = c.id ORDER BY c.id'
        );
        return rows;
    }
    async detail(id) {
        const [ rows ] = await pool.execute(
            `SELECT c.id, c.name, d.summary, d.lesson_title AS lessonTitle, d.lesson,
                    d.exercise, d.answer
            FROM courses c LEFT JOIN course_details d ON d.course_id = c.id
            WHERE c.id = ?`,
            [ id ]
        );
        const course = rows[0];
        if (!course) return;

        const [ questions ] = await pool.execute(
            'SELECT position, type, prompt, answer FROM course_questions WHERE course_id = ? ORDER BY position',
            [ id ]
        );
        return { ...course, questions };

    }
}

module.exports = CourseService;

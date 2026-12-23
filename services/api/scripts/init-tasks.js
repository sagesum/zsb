const mysql = require('mysql2/promise');

async function initializeTasks() {
    const db = await mysql.createConnection({
        host: '127.0.0.1',
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: 'learning_platform',
    });
    try {
        await db.execute(`CREATE TABLE IF NOT EXISTS learning_tasks (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            teacher_id VARCHAR(32) NOT NULL,
            teacher_name VARCHAR(100) NOT NULL,
            student_id VARCHAR(32) NOT NULL,
            student_name VARCHAR(100) NOT NULL,
            title VARCHAR(100) NOT NULL,
            content TEXT NOT NULL,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            INDEX tasks_by_teacher (teacher_id, id),
            INDEX tasks_by_student (student_id, id)
        ) DEFAULT CHARSET=utf8mb4`);
        console.log('学习任务表已准备好。');
    } finally {
        await db.end();
    }
}

initializeTasks().catch(error => {
    console.error(error.code || error.message);
    process.exitCode = 1;
});

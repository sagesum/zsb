const mysql = require('mysql2/promise');

const courses = [
    {
        name: '高等数学',
        summary: '复习函数、极限、连续与导数，从典型计算题入手。',
        title: '函数与极限',
        lesson: '当自变量趋近某一点时，函数值可能趋近一个确定的数。求有理式的极限时，可以先尝试代入。如果出现 0/0，应先因式分解或通分，再对化简后的式子求极限。',
        exercise: '当 x 趋近于 1 时，求 (x² − 1) ÷ (x − 1) 的极限。',
        answer: '将分子分解为 (x − 1)(x + 1)。在 x ≠ 1 时约去 x − 1，得到 x + 1，因此极限为 2。',
    },
    {
        name: '大学英语',
        summary: '练习语法、词汇与阅读理解，积累常见题型的解题方法。',
        title: '主谓一致',
        lesson: '判断主语的单复数时，要先找到主语的中心词。主语与谓语之间的介词短语通常用来修饰主语，短语里名词的单复数不会改变谓语形式。',
        exercise: '选择正确的动词。The list of books (is / are) on the desk.',
        answer: '选 is。主语的中心词是单数名词 list，of books 修饰 list。',
    },
    {
        name: '计算机基础',
        summary: '学习进制转换、计算机组成与常用网络概念。',
        title: '二进制与十进制',
        lesson: '二进制使用 0 和 1。把整数转换为十进制时，从右往左将各位分别乘以 2⁰、2¹、2² 等，再把结果相加。',
        exercise: '把二进制数 10110 转换为十进制。',
        answer: '1×16 + 0×8 + 1×4 + 1×2 + 0×1 = 22。',
    },
    {
        name: '大学语文',
        summary: '练习现代文阅读、论证分析和应用写作。',
        title: '论点与论据',
        lesson: '论点是作者要读者接受的主张，论据是支撑主张的材料。阅读时可以先找作者提倡或反对什么，再看作者用哪些事实或理由支持它。',
        exercise: '阅读「学校应延长图书馆开放时间。晚自习结束后，还有学生需要查阅纸质资料。」找出论点。',
        answer: '论点是「学校应延长图书馆开放时间」。学生晚自习后的查阅需求是支撑它的理由。',
    },
    {
        name: '管理学原理',
        summary: '掌握计划、组织、领导与控制的基本概念。',
        title: '管理的控制职能',
        lesson: '控制通常从明确标准开始，然后测量实际结果，与标准比较，并在发现偏差后采取措施。可以先判断偏差出在哪一步，再决定如何纠正。',
        exercise: '项目经理把本周实际完成的任务数与计划数比较，并针对延期调整安排。这主要体现哪项管理职能？',
        answer: '体现控制职能。对照标准发现偏差，再调整安排，是控制过程中的比较和纠偏。',
    },
];

const practice = {
    高等数学: [
        [ '单选题', '当 x 趋近于 0 时，(2x + 1) 的极限是多少？\nA. 0　B. 1　C. 2　D. 不存在', '选 B。多项式在 x = 0 处连续，直接代入得到 1。' ],
        [ '判断题', '如果函数在某一点有定义，那么它在该点一定连续。', '错误。连续还要求该点两侧的极限存在，并且等于该点的函数值。' ],
        [ '填空题', '函数 f(x) = x² 在 x = 3 处的导数值为 ____。', '6。先求导得到 f′(x) = 2x，然后代入 x = 3。' ],
    ],
    大学英语: [
        [ '单选题', 'Each of the students ____ a notebook.\nA. has　B. have　C. having　D. to have', '选 A。主语的中心词 each 是单数。' ],
        [ '判断题', '在 “The boxes of paper are heavy.” 中，谓语 are 与 boxes 保持一致。', '正确。boxes 是主语的中心词，of paper 是修饰语。' ],
        [ '填空题', 'My brother ____ (study) English every morning.', 'studies。一般现在时中，第三人称单数主语要求谓语用 studies。' ],
    ],
    计算机基础: [
        [ '单选题', '二进制 1010 对应的十进制数是哪个？\nA. 8　B. 9　C. 10　D. 12', '选 C。1010₂ = 8 + 2 = 10。' ],
        [ '判断题', '二进制的整数位从右往左，其权重依次为 1、2、4、8。', '正确。最右一位对应 2⁰，向左每移动一位，权重乘以 2。' ],
        [ '填空题', '十进制的 13 写成二进制是 ____。', '1101。13 = 8 + 4 + 1。' ],
    ],
    大学语文: [
        [ '单选题', '“我们应培养阅读习惯。持续阅读能扩大词汇量。”哪项是作者的主张？\nA. 培养阅读习惯　B. 扩大词汇量　C. 解释词汇　D. 减少阅读', '选 A。第二句给出了支持这一主张的理由。' ],
        [ '判断题', '文章中的例子可以作为支持论点的论据。', '正确。例子只有与论点相关并能支持它时，才起到论据的作用。' ],
        [ '填空题', '议论文中用于证明作者主张的事实或道理称为 ____。', '论据。作者的主张是论点，支撑这一主张的材料是论据。' ],
    ],
    管理学原理: [
        [ '单选题', '把团队的工作分配给各成员，主要体现哪项职能？\nA. 计划　B. 组织　C. 领导　D. 控制', '选 B。任务分配和职责划分属于组织职能。' ],
        [ '判断题', '控制过程需要把实际结果与事先设定的标准比较。', '正确。比较以后才能判断是否出现偏差。' ],
        [ '填空题', '确定目标并选定达成目标的方法，主要属于 ____ 职能。', '计划。计划说明要实现什么目标，以及打算怎么做。' ],
    ],
};

async function seed() {
    const db = await mysql.createConnection({
        host: '127.0.0.1',
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: 'learning_platform',
        charset: 'utf8mb4',
    });

    try {
        await db.execute(`CREATE TABLE IF NOT EXISTS courses (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL
        ) DEFAULT CHARSET=utf8mb4`);
        await db.execute(`CREATE TABLE IF NOT EXISTS course_details (
            course_id INT UNSIGNED PRIMARY KEY,
            summary VARCHAR(255) NOT NULL,
            lesson_title VARCHAR(100) NOT NULL,
            lesson TEXT NOT NULL,
            exercise TEXT NOT NULL,
            answer TEXT NOT NULL,
            FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
        ) DEFAULT CHARSET=utf8mb4`);
        await db.execute(`CREATE TABLE IF NOT EXISTS course_questions (
            course_id INT UNSIGNED NOT NULL,
            position SMALLINT UNSIGNED NOT NULL,
            type VARCHAR(20) NOT NULL,
            prompt TEXT NOT NULL,
            answer TEXT NOT NULL,
            PRIMARY KEY (course_id, position),
            FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
        ) DEFAULT CHARSET=utf8mb4`);

        await db.beginTransaction();
        for (const course of courses) {
            const [ existing ] = await db.execute('SELECT id FROM courses WHERE name = ? ORDER BY id LIMIT 1', [ course.name ]);
            let id = existing[0]?.id;

            if (!id && course.name === '高等数学') {
                const [ demo ] = await db.execute(
                    'SELECT id FROM courses WHERE name = ? ORDER BY id LIMIT 1',
                    [ '高等数学（MySQL 联调成功）' ]
                );
                id = demo[0]?.id;
                if (id) await db.execute('UPDATE courses SET name = ? WHERE id = ?', [ course.name, id ]);
            }

            if (!id) {
                const [ result ] = await db.execute('INSERT INTO courses (name) VALUES (?)', [ course.name ]);
                id = result.insertId;
            }

            await db.execute(
                `INSERT INTO course_details (course_id, summary, lesson_title, lesson, exercise, answer)
                 VALUES (?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE course_id = course_id`,
                [ id, course.summary, course.title, course.lesson, course.exercise, course.answer ]
            );

            const shortAnswer = [ '简答题', course.exercise, course.answer ];
            const questions = [ ...practice[course.name], shortAnswer ];
            for (const [ index, question ] of questions.entries()) {
                await db.execute(
                    `INSERT INTO course_questions (course_id, position, type, prompt, answer)
                     VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE course_id = course_id`,
                    [ id, index + 1, ...question ]
                );
            }
        }

        await db.commit();
        console.log('已准备 5 门示例课程及其练习题。');
    } catch (error) {
        await db.rollback();
        throw error;
    } finally {
        await db.end();
    }
}

seed().catch(error => {
    console.error(error.code || error.message);
    process.exitCode = 1;
});

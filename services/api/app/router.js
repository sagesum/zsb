/**
 * @param {Egg.Application} app - egg application
 */
module.exports = app => {
    const { router, controller } = app;
    router.get('/', controller.home.index);
    router.get('/api/courses', controller.course.list);
    router.get('/api/courses/:id', controller.course.detail);
    router.get('/api/task-profiles', controller.task.profiles);
    router.get('/api/tasks', controller.task.list);
    router.post('/api/tasks', controller.task.create);
};

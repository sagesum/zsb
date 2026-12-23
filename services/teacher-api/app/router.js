/**
 * @param {Egg.Application} app - egg application
 */
module.exports = app => {
    const { router, controller } = app;
    router.get('/', controller.home.index);
    router.get('/api/task-profiles', controller.profile.list);
    router.post('/api/tasks', controller.task.create);
    router.get('/api/tasks', controller.task.list);
};

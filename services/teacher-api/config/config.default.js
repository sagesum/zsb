/* eslint valid-jsdoc: "off" */

/**
 * @param {Egg.EggAppInfo} appInfo app info
 */
module.exports = appInfo => {
    /**
   * built-in config
   * @type {Egg.EggAppConfig}
   **/
    const config = exports = {};

    // use for cookie sign key, should change to your own and keep security
    config.keys = process.env.EGG_KEYS || appInfo.name + '_1797938943283_5493';
    config.cluster = { listen: { hostname: '127.0.0.1' } };

    // add your middleware config here
    config.middleware = [];

    // add your user config here
    const userConfig = {
    // myAppName: 'egg',
    };

    return {
        ...config,
        ...userConfig,
    };
};

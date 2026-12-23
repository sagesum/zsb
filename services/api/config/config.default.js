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
    config.keys = appInfo.name + '_1797938943283_5493';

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

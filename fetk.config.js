const axios = require('axios');
let proxyConf = {};

try {
  proxyConf = require('./proxy.config.js');
} catch (e) {
  console.log('根目录缺少 proxy.config.js 文件');
}

module.exports = {
  devEntry: {
    layout: './src/index.tsx',
  },
  buildEntry: {
    layout: './src/index.tsx',
  },
  webpackDevConfig: 'config/webpack.dev.config.js',
  webpackBuildConfig: 'config/webpack.build.config.js',
  webpackDllConfig: 'config/webpack.dll.config.js',
  theme: 'config/theme.js',
  template: 'src/index.html',
  output: '../pub/layout',
  eslintFix: false,
  hmr: false,
  port: 8000,
  extraBabelPlugins: [
    [
      'babel-plugin-import',
      {
        libraryName: 'antd',
        style: true,
      },
    ],
    '@babel/plugin-transform-object-assign',
    '@babel/plugin-transform-modules-commonjs'
  ],
  devServer: {
    inline: true,
    proxy: {
      '/api': 'http://10.10.103.157',
      '/api/billing': 'http://10.10.103.157',
      '/caas': {
        target: 'http://10.10.103.157',
        // pathRewrite: { '^/caas': '' },
      },
      '/v1': 'http://10.10.103.157',
      '/user':{
        target: 'http://10.10.103.157',
        // pathRewrite: { '^/user': '' },
      },
      '/oamapi':'http://10.10.103.157'
    },
    historyApiFallback: true,
    headers: {
      'cache-control': 'no-cache',
      'pragma': 'no-cache'
    },
    before: async (app, server) => {
      try {
        const response = await axios.post('http://10.10.103.157/api/rdb/auth/login', {
          // username: 'zhutianhao',
          // password: '123456',
          username: 'root',
          password: 'root.2020',
          is_ldap: 0,
        });
        server.headers = server.headers || {};
        server.headers['set-cookie'] = response.headers['set-cookie'];
      } catch (e) {
        console.log(e);
      }
    },
  },
  jsLoaderExclude: /node_modules\/(?!react-intl|intl-messageformat|intl-messageformat-parser)/
};

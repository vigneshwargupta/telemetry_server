module.exports = {
  apps: [{
    name: 'parking.server',
    cwd: './build-output/',
    script: 'server.js',
    env: {
      NODE_ENV: 'development'
    },
    env_production: {
      NODE_ENV: 'production'
    }
  }]
};

module.exports = {
  apps: [{
    name: 'shuiku',
    script: 'server.js',
    cwd: __dirname,
    watch: false,
    max_memory_restart: '200M',
    env: { NODE_ENV: 'production', PORT: 3000 },
    log_date_format: 'YYYY-MM-DD HH:mm:ss',
    error_file: 'logs/error.log',
    out_file: 'logs/out.log',
    merge_logs: true,
    autorestart: true,
    max_restarts: 10,
    restart_delay: 1000
  }]
};

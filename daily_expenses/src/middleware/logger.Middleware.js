const morgan = require('morgan');
const fs = require('fs');
const path = require('path');

const logDirectory = process.env.LOG_DIR || path.join(__dirname, '..', 'logs');
    if (!fs.existsSync(logDirectory)) fs.mkdirSync(logDirectory, { recursive: true });
        const accessLogStream = fs.createWriteStream(path.join(logDirectory, 'access.log'), { flags: 'a'});
        const loggerMiddleware = morgan('combined', { stream: accessLogStream });

module.exports = loggerMiddleware;
const pinoHttp = require("pino-http");
const pino = require("pino");

const logger = pinoHttp({
    level: "error",

    stream: pino.destination({
        dest: "./logs/error.log",
        mkdir: true
    }),

    redact: [
        "req.headers.authorization",
        "req.headers.cookie",
        "req.body.password",
        "req.body.newPassword",
        "req.body.currentPassword",
        "req.body.refreshToken",
        "res.headers.set-cookie"
    ]
});

module.exports = logger;
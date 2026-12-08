import winston from "winston";
import fs from "node:fs";
import path from "node:path";

// Create logs directory if it does not exist
const logDirectory = path.resolve("logs");

if (!fs.existsSync(logDirectory)) {
    fs.mkdirSync(logDirectory, { recursive: true });
}

// Configure Winston logger
const logger = winston.createLogger({

    level: "info",

    format: winston.format.combine(
        winston.format.timestamp({
            format: "YYYY-MM-DD HH:mm:ss"
        }),
        winston.format.errors({ stack: true }),
        winston.format.json()
    ),

    transports: [

        // Error logs
        new winston.transports.File({
            filename: path.join(logDirectory, "error.log"),
            level: "error"
        }),

        // Activity and information logs
        new winston.transports.File({
            filename: path.join(logDirectory, "activity.log")
        }),

        // Display logs in VS Code terminal
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.simple()
            )
        })

    ]

});

export default logger;
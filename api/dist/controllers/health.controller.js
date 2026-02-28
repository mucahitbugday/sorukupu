"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.healthCheck = void 0;
const db_1 = require("../config/db");
const healthCheck = async (_req, res) => {
    const result = await db_1.pool.query('SELECT NOW()');
    res.json({
        status: 'OK',
        dbTime: result.rows[0]
    });
};
exports.healthCheck = healthCheck;

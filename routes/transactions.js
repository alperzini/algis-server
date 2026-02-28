import express from "express";
import connection from "../utils/mysql.js";
import { v4 as uuidv4 } from 'uuid';
import { validateTransaction } from "../utils/dataValidation.js";

const router = express.Router();

// GET transactions
router.route("/")
    .get(async (req, res) => {
        const sql = "SELECT * FROM transactions";
        try {
            const [results] = await connection.query(sql);
            res.status(200).json(results);
        } catch (error) {
            console.log(error);
            res.status(500).send("Error Occured on server");
        }
    })

    .post(async (req, res) => {
        const sql = `INSERT INTO transactions SET ?`;
        const error = validateTransaction(req.body);

        if (error) {
            res.status(400).send("Data is incorrect");
        } else {

            try {
                const [results] = await connection.query(sql, req.body);
                res.status(200).json(results);

            } catch (error) {
                console.log(error);
                res.status(500).send("Error occured on server");
            };
        };
    })

// GET 1 expense
router.route("/:id")
    .get(async (req, res) => {
        const expenseId = req.params.id;
        const sql = `SELECT * FROM transactions WHERE transactions.id = ?`;
        try {
            const [results] = await connection.query(sql, [expenseId]);
            if (results.length === 0) {
                return res.status(404).json({
                    message: `No warehouse found with id ${warehouseId}`
                });
            }
            res.json(results[0]);
        } catch (error) {
            console.log(error);
            res.status(500).send("Error occured on the server");
        }
    });

export default router;
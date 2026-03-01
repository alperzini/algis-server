// routes/transactions.js
import express from "express";
import connection from "../utils/mysql.js";
import { validateTransaction } from "../utils/dataValidation.js";

const router = express.Router();

// GET all transactions
router
  .route("/")
  .get(async (req, res) => {
    const sql = "SELECT * FROM transactions";
    try {
      const [results] = await connection.query(sql);
      res.status(200).json(results);
    } catch (error) {
      console.log(error);
      res.status(500).send("Error occurred on server");
    }
  })

  // CREATE a new transaction
  .post(async (req, res) => {
    const sql = `INSERT INTO transactions SET ?`;
    try {
      // will throw if invalid
      validateTransaction(req.body);

      const [results] = await connection.query(sql, req.body);
      res.status(201).json({
        message: "Transaction created",
        id: results.insertId,
      });
    } catch (error) {
      if (error.name === "ZodError") {
        console.log(error);
        return res.status(400).json({
          message: "Data is incorrect",
          details: error.errors,
        });
      }
      console.log(error);
      res.status(500).send("Error occurred on server");
    }
  });

// GET + PATCH single transaction
router
  .route("/:id")
  // GET /transactions/:id
  .get(async (req, res) => {
    const transactionId = req.params.id;
    const sql = `SELECT * FROM transactions WHERE transactions.id = ?`;
    try {
      const [results] = await connection.query(sql, [transactionId]);
      if (results.length === 0) {
        return res.status(404).json({
          message: `No transaction found with id ${transactionId}`,
        });
      }
      res.json(results[0]);
    } catch (error) {
      console.log(error);
      res.status(500).send("Error occurred on the server");
    }
  })

  // PATCH /transactions/:id
  .patch(async (req, res) => {
    const transactionId = req.params.id;

    // Only allow specific fields to be patched
    const allowedFields = ["status", "notify", "escalation_reason", "comment"];

    const fields = [];
    const values = [];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        fields.push(`${field} = ?`);
        values.push(req.body[field]);
      }
    }

    if (fields.length === 0) {
      return res.status(400).json({
        message:
          "No valid fields provided. Allowed fields: status, notify, escalation_reason, comment",
      });
    }

    // Build dynamic UPDATE statement
    const sql = `
      UPDATE transactions
      SET ${fields.join(", ")}
      WHERE id = ?
    `;
    values.push(transactionId);

    try {
      const [result] = await connection.query(sql, values);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: `No transaction found with id ${transactionId}`,
        });
      }

      // Return updated row
      const [rows] = await connection.query(
        "SELECT * FROM transactions WHERE id = ?",
        [transactionId]
      );

      res.status(200).json({
        message: "Transaction updated successfully",
        transaction: rows[0],
      });
    } catch (error) {
      console.log(error);
      res.status(500).send("Error occurred while updating transaction");
    }
  });

export default router;
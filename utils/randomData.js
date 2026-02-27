import { z } from "zod";

const capitalize = (val) =>
    val.charAt(0).toUpperCase() + val.slice(1).toLowerCase();

const allowedCountries = [
    "Canada",
    "United States",
    "United Kingdom",
    "Germany",
    "France",
];

export const transactionSchema = z
    .object({
        amount: z
            .number()
            .refine((val) => Number.isInteger(val * 100), {
                message: "Amount must have exactly 2 decimal places",
            }),

        risk_band: z
            .string()
            .transform((val) => capitalize(val.trim()))
            .refine((val) => ["Low", "Medium", "High"].includes(val), {
                message: "Risk band must be Low, Medium, or High",
            }),

        recommended_action: z.enum(["Allow", "Block"]),

        transaction_datetime: z
            .string()
            .regex(
                /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d{6}$/,
                "transaction_datetime must be in format YYYY-MM-DD HH:MM:SS.ffffff"
            ),

        device: z.enum(["Tablet", "Mobile", "Desktop"]),

        country: z
            .string()
            .trim()
            .transform((val) =>
                val
                    .toLowerCase()
                    .replace(/\b\w/g, (c) => c.toUpperCase())
            )
            .refine((val) => allowedCountries.includes(val), {
                message: "Invalid country",
            }),

        transaction_channel: z.enum(["Online", "POS", "ATM"]),

        currency: z
            .string()
            .trim()
            .transform((val) => val.toUpperCase())
            .regex(/^[A-Z]{3}$/, "Currency must be a 3-letter ISO currency code"),
    })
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

export const transactionSchema = z.object({
    time: z
        .number()
        .nonnegative({ message: "Time must be non-negative" }),

    amount: z
        .number()
        .refine((val) => Number.isInteger(val * 100), {
            message: "Amount must have exactly 2 decimal places",
        }),

    fraud_probability: z
        .number()
        .min(0, { message: "Fraud probability cannot be less than 0" })
        .max(100, { message: "Fraud probability cannot be more than 100" })
        .refine((val) => Number.isInteger(val * 100), {
            message: "Fraud probability must have up to 2 decimal places",
        }),

    risk_band: z
        .string()
        .transform((val) => capitalize(val.trim()))
        .refine((val) => ["Low", "Medium", "High"].includes(val), {
            message: "Risk band must be Low, Medium, or High",
        }),

    recommended_action: z
        .enum(["Allow", "Block"])
        .optional()
        .nullable(),

    transaction_channel: z
        .string()
        .transform((val) => {
            const trimmed = val.trim();
            if (trimmed.toUpperCase() === "POS") return "POS";
            if (trimmed.toUpperCase() === "ATM") return "ATM";
            return capitalize(trimmed);
        })
        .refine(
            (val) => ["Online", "POS", "ATM"].includes(val),
            { message: "Transaction channel must be Online, POS, or ATM" }
        ),

    device: z
        .string()
        .transform(val => capitalize(val.trim()))
        .refine(val => ["Tablet", "Mobile", "Desktop"].includes(val), {
            message: "Device must be Tablet, Mobile, or Desktop",
        }),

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

    status: z
        .string()
        .transform((val) => capitalize(val.trim()))
        .refine(
            (val) =>
                ["Allow", "Block", "Review", "Escalate", "Auto-Block"].includes(
                    val
                ),
            { message: "Invalid status" }
        ),

    flag_recurrence: z
        .number()
        .int({ message: "flag_recurrence must be an integer" })
        .nonnegative()
        .optional()
        .default(0),
});


export function validateTransaction(data) {
    return transactionSchema.parse(data);
}
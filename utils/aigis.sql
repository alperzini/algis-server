DROP DATABASE IF EXISTS `aigis`;

CREATE DATABASE `aigis`;

USE `aigis`;

CREATE TABLE `transactions` (
  `id` CHAR(36) NOT NULL PRIMARY KEY DEFAULT(UUID()),
  `time` DECIMAL(10, 2) NOT NULL,
  `fraud_probability` DECIMAL(5, 2) NOT NULL,
  `amount` DECIMAL(15, 2) NOT NULL,
  `risk_band` ENUM('Low', 'Medium', 'High') NOT NULL,
  `recommended_action` ENUM('Allow', 'Block'),
  `status` ENUM ('Allow', 'Auto-Block', 'Block', 'Review', 'Escalate'),
  `escalation_manager` VARCHAR(100),
  `transaction_datetime` DATETIME(6) NOT NULL,
  `device` ENUM('Tablet', 'Desktop', 'Mobile') NOT NULL,
  `country` VARCHAR(100) NOT NULL,
  `transaction_channel` ENUM('Online', 'POS', 'ATM') NOT NULL,
  `currency` CHAR(3) NOT NULL DEFAULT 'CAD',
  `flag_recurrence` INT DEFAULT 0,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
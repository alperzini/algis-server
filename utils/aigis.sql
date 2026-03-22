DROP DATABASE IF EXISTS `aigis`;

CREATE DATABASE `aigis`;

USE `aigis`;

CREATE TABLE `transactions` (
  `id` CHAR(36) NOT NULL PRIMARY KEY DEFAULT (UUID()),
  `time` DECIMAL(10, 2) NOT NULL,
  `fraud_probability` DECIMAL(5, 2) NOT NULL,
  `amount` DECIMAL(15, 2) NOT NULL,
  `risk_band` ENUM('Low', 'Medium', 'High') NOT NULL,
  `recommended_action` ENUM('Allow', 'Block'),

  -- PATCH API–friendly fields
  `status` VARCHAR(50) NULL,               -- e.g. 'User Approved', 'User Blocked', 'Pending Review'
  `notify` VARCHAR(100) NULL,              -- e.g. 'fraud_team', 'supervisor', 'risk_analyst'
  `escalation_reason` VARCHAR(255) NULL,   -- e.g. 'pattern', 'value', 'location'
  `comment` VARCHAR(255) NULL,             -- free-text comments from UI

  `transaction_datetime` DATETIME(6) NOT NULL,
  `device` ENUM('Tablet', 'Desktop', 'Mobile') NOT NULL,
  `country` VARCHAR(100) NOT NULL,
  `transaction_channel` ENUM('Online', 'POS', 'ATM') NOT NULL,
  `currency` CHAR(3) NOT NULL DEFAULT 'CAD',
  `flag_recurrence` INT DEFAULT 0,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;
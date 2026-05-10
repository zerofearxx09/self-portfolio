-- ================================================
--  ARADHYA'S PORTFOLIO — Database Schema
--  Database: if0_41878252_portfolio
-- ================================================

-- Create contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id         INT UNSIGNED    NOT NULL AUTO_INCREMENT,
  name       VARCHAR(100)    NOT NULL,
  email      VARCHAR(255)    NOT NULL,
  message    TEXT            NOT NULL,
  ip_address VARCHAR(45)     NOT NULL DEFAULT '',
  created_at TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_email   (email),
  INDEX idx_created (created_at)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Contact form submissions from portfolio website';

-- Verify
DESCRIBE contact_messages;
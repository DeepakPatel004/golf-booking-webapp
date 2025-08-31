-- Create the database if it doesn't already exist
CREATE DATABASE IF NOT EXISTS golf;

-- Use the newly created database
USE golf;

-- Create the table for call requests, matching your specific schema
CREATE TABLE IF NOT EXISTS info (
  uuid VARCHAR(50) PRIMARY KEY,
  name VARCHAR(20) NOT NULL,
  contact_number VARCHAR(100) NOT NULL UNIQUE, -- Using a safe length based on your image
  msg VARCHAR(100),
  time VARCHAR(15),
  submission_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create the table for admin users, matching your specific schema
CREATE TABLE IF NOT EXISTS admin (
  username VARCHAR(20) NOT NULL UNIQUE,
  password VARCHAR(30) NOT NULL
);

-- Optional: Insert a default admin user to make testing easier
-- IMPORTANT: In a real application, you should use a secure, hashed password!
INSERT INTO admin (username, password) VALUES ('admin', 'password123');
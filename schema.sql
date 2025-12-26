-- Create database
CREATE DATABASE IF NOT EXISTS students_db;

-- Use the database
USE students_db;

-- Create students table
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    age INT NOT NULL,
    height INT NOT NULL,
    weight INT NOT NULL,
    grade VARCHAR(10) NOT NULL
);

-- Insert sample data
INSERT INTO students (name, age, height, weight, grade) VALUES
('Jackson Miller', 18, 172, 62, 'B+'),
('Willim Hamzer', 19, 168, 58, 'A'),
('Jacob Nithoer', 17, 175, 65, 'B'),
('Luter Kahhip', 20, 170, 60, 'A'),
('Togo Ualouer', 18, 178, 68, 'C+'),
('Prigozin Rozer', 19, 165, 55, 'B'),
('Rick grime', 17, 180, 70, 'A'),
('Bobby Maiier', 18, 173, 63, 'B+');
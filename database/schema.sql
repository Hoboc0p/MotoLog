SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS motolog
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE motolog;

DROP TABLE IF EXISTS interventii;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE interventii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  motoId VARCHAR(50) NOT NULL DEFAULT 'yamaha',
  title VARCHAR(100) NOT NULL,
  type ENUM('Consumabile', 'Reparație', 'Inspecție') NOT NULL DEFAULT 'Consumabile',
  cost INT UNSIGNED NOT NULL DEFAULT 0,
  is_done BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_interventii_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_interventii_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_interventii_user (user_id)
);

INSERT INTO categorii (nume) VALUES
  ('Motor & Transmisie'),
  ('Frâne & Suspensie'),
  ('Electrice & Consumabile');

INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@motolog.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
  (2, 'Bogdan Demo', 'bogdan@motolog.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');

INSERT INTO interventii (user_id, categorie_id, motoId, title, type, cost, is_done) VALUES
  (1, 1, 'yamaha', 'Schimb ulei și filtru', 'Consumabile', 350, FALSE),
  (1, 1, 'honda', 'Curățare și ungere lanț', 'Consumabile', 80, TRUE),
  (1, 2, 'kawasaki', 'Verificare plăcuțe frână', 'Inspecție', 120, FALSE),
  (2, 2, 'yamaha', 'Reglaj suspensie față', 'Reparație', 280, FALSE),
  (2, NULL, 'honda', 'Verificare generală sezon', 'Inspecție', 150, FALSE);
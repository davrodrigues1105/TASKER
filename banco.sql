CREATE DATABASE IF NOT EXISTS db_tasker
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE db_tasker;

CREATE TABLE IF NOT EXISTS tb_tipoTarefa (
  idTipo INT PRIMARY KEY,
  nomeTipo VARCHAR(30) NOT NULL
);

CREATE TABLE IF NOT EXISTS tb_tarefa (
  idTarefa INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(100) NOT NULL,
  `date` DATE NULL,
  descricao VARCHAR(255),
  hora VARCHAR(8),
  idTipo INT NOT NULL,
  FOREIGN KEY (idTipo) REFERENCES tb_tipoTarefa (idTipo)
);

INSERT IGNORE INTO tb_tipoTarefa (idTipo, nomeTipo) VALUES
  (1, 'Estudo'),
  (2, 'Urgente'),
  (3, 'Evento'),
  (4, 'Lembrete'),
  (5, 'Financeiro');

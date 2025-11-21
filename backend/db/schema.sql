-- Minimal schema for chaointertidal (MySQL/MariaDB)

CREATE TABLE IF NOT EXISTS user (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  account VARCHAR(64) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  nickname VARCHAR(64) NOT NULL,
  role ENUM('user','admin') NOT NULL DEFAULT 'user'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS bio (
  id VARCHAR(32) PRIMARY KEY,
  cn_name VARCHAR(128) NOT NULL,
  en_name VARCHAR(128) NOT NULL,
  taxonomy VARCHAR(256) NOT NULL,
  `desc` TEXT NOT NULL,
  img_url VARCHAR(512) NOT NULL,
  audio_url VARCHAR(512) NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS favorite (
  user_id BIGINT NOT NULL,
  bio_id VARCHAR(32) NOT NULL,
  PRIMARY KEY (user_id, bio_id),
  CONSTRAINT fk_fav_user FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE,
  CONSTRAINT fk_fav_bio FOREIGN KEY (bio_id) REFERENCES bio(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Helpful indexes
CREATE INDEX IF NOT EXISTS idx_bio_cn_name ON bio(cn_name);
CREATE INDEX IF NOT EXISTS idx_bio_en_name ON bio(en_name);

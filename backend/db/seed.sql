-- Seed data for chaointertidal
USE chaointertidal;

INSERT INTO user(account,password_hash,nickname,role) VALUES
('demo','demo_hash','Demo','user')
ON DUPLICATE KEY UPDATE nickname=VALUES(nickname);

INSERT INTO bio(id,cn_name,en_name,taxonomy,`desc`,img_url,audio_url) VALUES
('BIO-0001','中华鲟','Chinese Sturgeon','Chordata/Actinopterygii/Acipenseriformes','示例物种','https://example.com/bio1.jpg',NULL),
('BIO-0002','海豚','Dolphin','Chordata/Mammalia/Cetacea','示例物种2','https://example.com/bio2.jpg',NULL),
('BIO-0003', '新的生物', 'New Bio', '科/属/种', '描述...', 'https://...', NULL)
ON DUPLICATE KEY UPDATE cn_name=VALUES(cn_name), en_name=VALUES(en_name);

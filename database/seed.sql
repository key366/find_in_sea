-- Seed data for 潮间志

-- 1. Insert Users
INSERT INTO `user` (account, password_hash, nickname, role) VALUES 
('admin', 'admin_hash_placeholder', 'Admin User', 'admin'),
('user1', 'user1_hash_placeholder', 'Ocean Lover', 'user');

-- 2. Insert Bio Data (Sample: Clownfish & Blue Whale)
INSERT INTO bio (id, cn_name, en_name, taxonomy, `desc`, img_url) VALUES 
('1001', '小丑鱼', 'Clownfish', 'Chordata/Actinopterygii/Perciformes/Pomacentridae', '小丑鱼是对雀鲷科海葵鱼亚科鱼类的俗称，因为脸上都有一条或两条白色条纹，好似京剧中的丑角而得名。', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Clown_fish_in_the_Andaman_Coral_Reef.jpg/640px-Clown_fish_in_the_Andaman_Coral_Reef.jpg'),
('1002', '蓝鲸', 'Blue Whale', 'Chordata/Mammalia/Artiodactyla/Balaenopteridae', '蓝鲸是属于须鲸小目的海洋哺乳动物。不仅是地球上现存体型最大的动物，也是地球史上最大的动物。', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg/640px-Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg'),
('1003', '中华白海豚', 'Indo-Pacific Humpback Dolphin', 'Chordata/Mammalia/Artiodactyla/Delphinidae', '中华白海豚属于鲸偶蹄目海豚科，主要分布于西太平洋和印度洋的沿岸水域。', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Sousa_chinensis_01.jpg/640px-Sousa_chinensis_01.jpg');

-- 3. Insert Favorites
INSERT INTO favorite (user_id, bio_id) VALUES 
(2, '1001'),
(2, '1003');

-- 4. Insert Notices
INSERT INTO notice (title, content) VALUES 
('欢迎来到潮间志', '这是我们的第一条通知，欢迎大家使用潮间志App！'),
('系统维护通知', '我们将于本周日进行系统维护，届时服务可能会短暂中断。');

-- Zero to Data Analyst · Week 5 · Ep 16 · Change data safely: UPDATE and DELETE
-- Open MySQL Workbench, click your connection, then paste these into the Query tab.
-- Run a line: click in it and press Ctrl + Enter (Cmd + Return on a Mac), or click the lightning icon.

USE shop;                         -- the shop database from Ep 02

-- Start fresh: the deliveries table from Ep 15, and Safe Updates switched on. Run these five lines once.
-- DROP TABLE IF EXISTS deletes only this deliveries table, so you always start again with 8 rows.
SET SQL_SAFE_UPDATES = 1;
DROP TABLE IF EXISTS deliveries;
CREATE TABLE deliveries (order_id INT, city VARCHAR(40));
INSERT INTO deliveries VALUES (101, 'Hyderabad'), (102, 'Bengaluru'), (103, 'Hyderabad'), (104, ' Bengaluru'), (105, 'chennai'), (106, 'Bangalore'), (107, 'Hyderabad'), (108, 'Bengaluru');
-- Order 104 still has the hidden space, and order 106 says Bangalore.
-- Check: this should say 8.
SELECT COUNT(*) FROM deliveries;

-- 1. The mistake. No WHERE means every row: all 8 cities would become Bengaluru.
--    Run it. You should get Error Code: 1175 (safe update mode). That error is the point: it just saved the table.
--    If it ran and said 8 rows affected, Safe Updates was off. Run the five setup lines again.
UPDATE deliveries SET city = 'Bengaluru';

-- 2. Safe mode wants a key column in the WHERE. order_id is different for every order, so make it the key.
ALTER TABLE deliveries ADD PRIMARY KEY (order_id);

-- 3. Point at the exact rows. Output: 2 row(s) affected, Rows matched: 2, Changed: 2. Not 8. Just 2.
UPDATE deliveries SET city = 'Bengaluru' WHERE order_id IN (104, 106);

-- 4. Last episode's count again, with no TRIM and no REPLACE: Bengaluru 4, Hyderabad 3, chennai 1.
--    The table itself is clean now.
SELECT city, COUNT(*) AS orders FROM deliveries GROUP BY city ORDER BY orders DESC;

-- A habit worth keeping: before any UPDATE or DELETE, run the same WHERE as a SELECT first.
-- If it shows only the rows you meant, swap SELECT * for the UPDATE or DELETE.
SELECT * FROM deliveries WHERE order_id IN (104, 106);

-- Your turn: order 105 got cancelled. Delete it with DELETE FROM, and don't forget the WHERE.
-- How many orders are left? Comment your answer on the reel.
-- (The answer is at the bottom of the Ep 16 step sheet.)

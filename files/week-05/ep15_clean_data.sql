-- Zero to Data Analyst · Week 5 · Ep 15 · Clean messy data: LENGTH, TRIM and REPLACE
-- Open MySQL Workbench, click your connection, then paste these into the Query tab.
-- Run a line: click in it and press Ctrl + Enter (Cmd + Return on a Mac), or click the lightning icon.

USE shop;                         -- the shop database from Ep 02

-- The deliveries table from the video. Run these three lines once.
-- DROP TABLE IF EXISTS deletes only this deliveries table, so you always start fresh with 8 rows.
DROP TABLE IF EXISTS deliveries;
CREATE TABLE deliveries (order_id INT, city VARCHAR(40));
INSERT INTO deliveries VALUES (101, 'Hyderabad'), (102, 'Bengaluru'), (103, 'Hyderabad'), (104, ' Bengaluru'), (105, 'chennai'), (106, 'Bangalore'), (107, 'Hyderabad'), (108, 'Bengaluru');
-- Look at order 104: there is a space before Bengaluru. That space is the invisible character.
-- Check: this should say 8. If it says 16 or 24, the INSERT ran more than once. Run the three lines above again.
SELECT COUNT(*) FROM deliveries;

-- 1. Which city gets the most orders? Hyderabad 3 looks like the winner.
--    But Bengaluru is there twice (2 and 1), and Bangalore once.
SELECT city, COUNT(*) AS orders FROM deliveries GROUP BY city ORDER BY orders DESC;

-- 2. Find the invisible character. LENGTH counts the characters:
--    Bengaluru is 9, but order 104 says 10. That's the space at the start.
SELECT city, LENGTH(city) FROM deliveries;

-- 3. TRIM cuts the spaces off both ends. Now Bengaluru has 3: a tie with Hyderabad.
--    Bangalore is still on its own.
SELECT TRIM(city) AS clean_city, COUNT(*) AS orders FROM deliveries GROUP BY clean_city ORDER BY orders DESC;

-- These only clean the result. The table still has the space. Next episode: fix it for good with UPDATE.

-- Your turn: put REPLACE around the TRIM, and change Bangalore to Bengaluru.
-- Which city really gets the most orders? Comment your answer on the reel.
-- (The answer is at the bottom of the Ep 15 step sheet.)

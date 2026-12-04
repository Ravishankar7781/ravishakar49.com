-- Zero to Data Analyst · Week 4 · Ep 13 · Quick wins: DISTINCT, LIMIT, MIN and MAX
-- Open MySQL Workbench, click your connection, then paste these into the Query tab.
-- Run a line: click in it and press Ctrl + Enter (Cmd + Return on a Mac), or click the lightning icon.

USE shop;                         -- the shop database from Ep 02

-- Missed Ep 08? This makes the spends table for you. (Already have it? This line does nothing new.)
CREATE TABLE IF NOT EXISTS spends (item VARCHAR(40), category VARCHAR(20), amount INT);
-- Only run this INSERT if your spends table is empty:
-- INSERT INTO spends VALUES ('room rent', 'rent', 600), ('groceries', 'food', 100), ('bus pass', 'travel', 80), ('takeaway', 'food', 30), ('gym', 'gym', 25), ('meal deal', 'food', 5);

-- 1. Every category, as it is: 6 rows, and food shows up three times.
SELECT category FROM spends;

-- 2. DISTINCT: each value just once (rent, food, travel, gym).
--    Like a wedding guest list: your aunty can call three times, she's still on the list once.
SELECT DISTINCT category FROM spends;

-- 3. COUNT(DISTINCT ...): just the number. 4 different things I spend on.
--    Got a million orders? COUNT(DISTINCT customer) is the same line for different customers.
SELECT COUNT(DISTINCT category) FROM spends;

-- 4. LIMIT: just the top three (room rent, groceries, bus pass).
--    LIMIT only cuts the list, so sort first with ORDER BY, or you get any three rows.
SELECT item, amount FROM spends ORDER BY amount DESC LIMIT 3;

-- 5. MIN and MAX: smallest 5, biggest 600, in one line.
SELECT MIN(amount), MAX(amount) FROM spends;

-- Your turn: the biggest spend in each category. MAX of amount, with GROUP BY category, like Ep 08.
-- What's the biggest one for food? Comment it on the reel.
-- (The answer is at the bottom of the Ep 13 step sheet.)

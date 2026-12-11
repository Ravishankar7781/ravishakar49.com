-- Zero to Data Analyst · Week 5 · Ep 14 · Subqueries: a query inside a query
-- Open MySQL Workbench, click your connection, then paste these into the Query tab.
-- Run a line: click in it and press Ctrl + Enter (Cmd + Return on a Mac), or click the lightning icon.

USE shop;                         -- the shop database from Ep 02

-- Missed Ep 08? This makes the spends table for you. (Already have it? This line does nothing new.)
CREATE TABLE IF NOT EXISTS spends (item VARCHAR(40), category VARCHAR(20), amount INT);
-- Only run this INSERT if your spends table is empty:
-- INSERT INTO spends VALUES ('room rent', 'rent', 600), ('groceries', 'food', 100), ('bus pass', 'travel', 80), ('takeaway', 'food', 30), ('gym', 'gym', 25), ('meal deal', 'food', 5);

-- 1. The inner query on its own: the biggest spend is 600. But it doesn't say which item.
SELECT MAX(amount) FROM spends;

-- 2. Wrap it in brackets and put it in WHERE: which item was it? (room rent, 600)
--    SQL runs the part in brackets first, gets 600, then runs WHERE amount = 600.
--    Like a class result: first you ask, what's the top mark? Then you ask, who got it?
SELECT item, amount FROM spends WHERE amount = (SELECT MAX(amount) FROM spends);

-- 3. The average on its own: 140 (Workbench shows 140.0000).
SELECT AVG(amount) FROM spends;

-- 4. Which spends are above average? Swap = for >. Just room rent:
--    600 is more than everything else put together (100 + 80 + 30 + 25 + 5 = 240).
SELECT item, amount FROM spends WHERE amount > (SELECT AVG(amount) FROM spends);

-- Your turn: the item with the smallest spend. Same as line 2, just swap MAX for MIN.
-- Which item is it? Comment it on the reel.
-- (The answer is at the bottom of the Ep 14 step sheet.)

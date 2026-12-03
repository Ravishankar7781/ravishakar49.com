-- Zero to Data Analyst · Week 4 · Ep 12 · Window functions: RANK and running totals
-- Open MySQL Workbench, click your connection, then paste these into the Query tab.
-- Run a line: click in it and press Ctrl + Enter (Cmd + Return on a Mac), or click the lightning icon.
-- Window functions need MySQL 8.0 or newer. Not sure? Run: SELECT VERSION();

USE shop;                         -- the shop database from Ep 02

-- Missed Ep 08? This makes the spends table for you. (Already have it? This line does nothing new.)
CREATE TABLE IF NOT EXISTS spends (item VARCHAR(40), category VARCHAR(20), amount INT);
-- Only run this INSERT if your spends table is empty:
-- INSERT INTO spends VALUES ('room rent', 'rent', 600), ('groceries', 'food', 100), ('bus pass', 'travel', 80), ('takeaway', 'food', 30), ('gym', 'gym', 25), ('meal deal', 'food', 5);

-- RANK: number every row, biggest spend first.
-- RANK, open and close the brackets, then OVER. Inside OVER: ORDER BY amount DESC.
SELECT item, amount,
  RANK() OVER (ORDER BY amount DESC) AS spends_rank
FROM spends;                      -- room rent 1, groceries 2, bus pass 3 ... meal deal 6
-- GROUP BY squashes your rows (one row per group). OVER doesn't squash anything:
-- every row stays, it just gets a number next to it.

-- A running total: same idea, with SUM.
SELECT item, amount,
  SUM(amount) OVER (ORDER BY amount DESC) AS running
FROM spends;                      -- 600, 700, 780, 810, 835, 840
-- It keeps adding as it goes down. The last row, 840, is everything.
-- Rent and groceries alone are already 700 of the 840.

-- Bonus: only the top 3.
-- WHERE runs before the rank exists, so WHERE spends_rank <= 3 in the same query gives
-- Error Code: 1054. Unknown column 'spends_rank' in 'where clause'
-- Rank inside a CTE (Ep 11), then filter outside it:
WITH ranked AS (
  SELECT item, amount,
    RANK() OVER (ORDER BY amount DESC) AS spends_rank
  FROM spends
)
SELECT * FROM ranked
WHERE spends_rank <= 3;           -- room rent, groceries, bus pass

-- Your turn: in the first query, change DESC to ASC.
-- Which item is ranked one now? Comment it on the reel.
-- (The answer is at the bottom of the Ep 12 step sheet.)

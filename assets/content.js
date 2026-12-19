/* AnalytixAI site content. This is the one file to edit each week:
   - a week's resources go live by adding files to WEEKS[n].files (and uploading them to /files/week-n/)
   - approved learner projects go into SHOWCASE
   Weeks unlock by date on their own; nothing else needs changing. */
window.SITE = {
  seasonStart: Date.UTC(2026, 10, 2, 0, 0, 0),          // Mon 2 Nov 2026, 00:00 UK time (GMT)
  epOpensH: [0, 61.5, 109.5],                           // Ep 1 opens with its week, Ep 2 Wed 13:30, Ep 3 Fri 13:30 UK (hours after Mon 00:00)
  week1Opens: Date.UTC(2026, 10, 1, 21, 0, 0),          // Week 1 opened early: Sun 1 Nov 2026, 21:00 UK time (weeks 2-12 keep their Monday dates)
  weekEarly: { 2: Date.UTC(2026, 10, 8, 18, 30, 0) },   // weeks opened early: Week 2 opened Sun 8 Nov, 18:30 UK time, instead of Mon 9 Nov 00:00
  epEarly: { '1-2': Date.UTC(2026, 10, 4, 2, 45, 0), '1-3': Date.UTC(2026, 10, 5, 23, 15, 0) },   // episodes opened early ('week-ep'): Week 1 Ep 2 opened Wed 4 Nov 02:45 UK, Ep 3 Thu 5 Nov 23:15 UK, instead of 13:30
  instagram: 'https://www.instagram.com/analytixai_/',
  instagramDM: 'https://ig.me/m/analytixai_',
  linkedin: 'https://www.linkedin.com/in/kurma-ravishankar',
  github: 'https://github.com/Ravishankar7781',
  submitForm: ''                                          // optional: a Google Form link for showcase entries
};

/* Modules in learning order (public on the roadmap). */
window.MODULES = ['Data Foundations', 'SQL', 'MS Excel', 'Statistics for Analysts', 'Data Visualisation', 'Python', 'Applied Statistics', 'Portfolio, Storytelling & Job Hunt'];

/* Twelve weeks. A week's title and episodes are stored encoded (same as the roadmap) and only decoded
   once that week unlocks, so locked weeks can't be read from the page source.
   first: the number of the week's first episode, when it isn't (week - 1) * 3 + 1 (Week 4 starts at Ep 11 because the bonus JOINs reel was Ep 10)
   show: how many of the week's episodes to list, when not all of them
   t: the week's title, when it isn't the one stored in WEEK_ENC (Week 5 became SQL when SQL ran longer than planned)
   files: [{name, href, type, note, ep}]  (ep = which episode of the week the file belongs to: 1, 2 or 3; it shows once that episode is out) */
window.WEEKS = [
  { n: 1,  mods: [1, 2], files: [
      { ep: 1, name: 'Week1_Find_All_Five.pdf', href: 'files/week-01/Week1_Find_All_Five.pdf', type: 'PDF', note: 'Ep 01 worksheet: find row, column, ID, data type and messy data, with answers' },
      { ep: 1, name: 'week1_orders.csv', href: 'files/week-01/week1_orders.csv', type: 'CSV', note: '40 orders from August 2026. Opens in Excel or Google Sheets' },
      { ep: 1, name: 'Week1_all_files.zip', href: 'files/week-01/Week1_all_files.zip', type: 'ZIP', note: 'All Ep 01 files in one download', all: true },
      { ep: 2, name: 'Ep02_Your_First_Database.pdf', href: 'files/week-01/Ep02_Your_First_Database.pdf', type: 'PDF', note: 'Ep 02 step sheet: set up MySQL Workbench, then make the shop database, with a quick check' },
      { ep: 2, name: 'ep02_shop.sql', href: 'files/week-01/ep02_shop.sql', type: 'SQL', note: 'The three lines from the video: CREATE DATABASE shop, SHOW DATABASES, USE shop' },
      { ep: 3, name: 'Ep03_Your_First_Table.pdf', href: 'files/week-01/Ep03_Your_First_Table.pdf', type: 'PDF', note: 'Ep 03 step sheet: make the orders table, fill it, see it, break it on purpose, then your turn with the answer' },
      { ep: 3, name: 'ep03_orders.sql', href: 'files/week-01/ep03_orders.sql', type: 'SQL', note: 'Every line from the video: USE shop, CREATE TABLE orders, INSERT the 3 orders, SELECT' }
    ] },
  { n: 2,  mods: [2],    files: [
      { ep: 1, name: 'Ep04_Pick_Columns_and_Do_Maths.pdf', href: 'files/week-02/Ep04_Pick_Columns_and_Do_Maths.pdf', type: 'PDF', note: 'Ep 04 step sheet: pick columns, then plus, AS, times and ROUND, break it on purpose, and your turn with the answer' },
      { ep: 1, name: 'ep04_columns_and_maths.sql', href: 'files/week-02/ep04_columns_and_maths.sql', type: 'SQL', note: 'Every line from the video, and it makes the orders table for you if you missed Ep 03' },
      { ep: 2, name: 'Ep05_WHERE_Pick_the_Rows.pdf', href: 'files/week-02/Ep05_WHERE_Pick_the_Rows.pdf', type: 'PDF', note: 'Ep 05 step sheet: WHERE with text, WHERE with numbers, break it on purpose, and your turn with the answer' },
      { ep: 2, name: 'ep05_where.sql', href: 'files/week-02/ep05_where.sql', type: 'SQL', note: 'Every line from the video, and it makes the orders table for you if you missed Ep 03' },
      { ep: 3, name: 'Ep06_AND_OR_IN.pdf', href: 'files/week-02/Ep06_AND_OR_IN.pdf', type: 'PDF', note: 'Ep 06 step sheet: AND, OR and IN with the row checks, the missing-column mistake, and your turn with the answer' },
      { ep: 3, name: 'ep06_and_or_in.sql', href: 'files/week-02/ep06_and_or_in.sql', type: 'SQL', note: 'Every line from the video, and it makes the orders table for you if you missed Ep 03' }
    ] },
  { n: 3,  mods: [2],    files: [
      { ep: 1, name: 'Ep07_BETWEEN_LIKE_ORDER_BY.pdf', href: 'files/week-03/Ep07_BETWEEN_LIKE_ORDER_BY.pdf', type: 'PDF', note: 'Ep 07 step sheet: BETWEEN, LIKE with %, ORDER BY and DESC, break it on purpose, and your turn with the answer' },
      { ep: 1, name: 'ep07_between_like_order_by.sql', href: 'files/week-03/ep07_between_like_order_by.sql', type: 'SQL', note: 'Every line from the video, and it makes the orders table for you if you missed Ep 03' },
      { ep: 2, name: 'Ep08_COUNT_SUM_AVG_GROUP_BY.pdf', href: 'files/week-03/Ep08_COUNT_SUM_AVG_GROUP_BY.pdf', type: 'PDF', note: 'Ep 08 step sheet: the new spends table, COUNT, SUM, AVG, GROUP BY, WHERE vs HAVING, and your turn with the answer' },
      { ep: 2, name: 'ep08_count_sum_avg_group_by.sql', href: 'files/week-03/ep08_count_sum_avg_group_by.sql', type: 'SQL', note: 'Every line from the video, and it makes the new spends table for you' },
      { ep: 3, name: 'Ep09_JOINs_and_NULL.pdf', href: 'files/week-03/Ep09_JOINs_and_NULL.pdf', type: 'PDF', note: 'Ep 09 step sheet: the budgets table, JOIN with ON, LEFT JOIN, NULL, = NULL vs IS NULL, and your turn with the answer' },
      { ep: 3, name: 'ep09_join_null.sql', href: 'files/week-03/ep09_join_null.sql', type: 'SQL', note: 'Every line from the video, and it makes the spends table for you if you missed Ep 08' },
      { ep: 3, bonus: 'The other JOINs: RIGHT, FULL OUTER, CROSS and SELF', name: 'Ep09_bonus_JOIN_cheat_sheet.pdf', href: 'files/week-03/Ep09_bonus_JOIN_cheat_sheet.pdf', type: 'PDF', note: 'Bonus: every JOIN on one page. INNER, LEFT, RIGHT, FULL OUTER (with UNION), CROSS and SELF JOIN, with pictures' },
      { ep: 3, bonus: 'The other JOINs: RIGHT, FULL OUTER, CROSS and SELF', name: 'ep09_bonus_other_joins.sql', href: 'files/week-03/ep09_bonus_other_joins.sql', type: 'SQL', note: 'Bonus: RIGHT JOIN, FULL OUTER JOIN, the forgotten-ON CROSS JOIN and a SELF JOIN, ready to run' }
    ] },
  { n: 4,  mods: [2],    project: 1, first: 11, show: 3, eps: { 3: 'Quick wins: DISTINCT, LIMIT, MIN and MAX' }, files: [   // the other-JOINs reel was Ep 10, so Week 4 starts at Ep 11; it lists Ep 11, Ep 12 (window functions) and Ep 13 (quick wins)
      { ep: 1, name: 'Ep11_CASE_WHEN_and_CTEs.pdf', href: 'files/week-04/Ep11_CASE_WHEN_and_CTEs.pdf', type: 'PDF', note: 'Ep 11 step sheet: CASE WHEN big or small, a CTE with WITH totals AS, why a CTE vanishes after one query, and your turn with the answer' },
      { ep: 1, name: 'ep11_case_when_cte.sql', href: 'files/week-04/ep11_case_when_cte.sql', type: 'SQL', note: 'Every line from the video, and it makes the spends table for you if you missed Ep 08' },
      { ep: 2, name: 'Ep12_RANK_running_totals.pdf', href: 'files/week-04/Ep12_RANK_running_totals.pdf', type: 'PDF', note: 'Ep 12 step sheet: RANK() OVER, why OVER keeps every row, a running total with SUM() OVER, a top-3 bonus, and your turn with the answer' },
      { ep: 2, name: 'ep12_rank_running_total.sql', href: 'files/week-04/ep12_rank_running_total.sql', type: 'SQL', note: 'Every line from the video plus the top-3 bonus, and it makes the spends table for you if you missed Ep 08' },
      { ep: 3, name: 'Ep13_quick_wins.pdf', href: 'files/week-04/Ep13_quick_wins.pdf', type: 'PDF', note: 'Ep 13 step sheet: DISTINCT, COUNT(DISTINCT), LIMIT with ORDER BY, MIN and MAX, two errors to watch for, and your turn with the answer' },
      { ep: 3, name: 'ep13_quick_wins.sql', href: 'files/week-04/ep13_quick_wins.sql', type: 'SQL', note: 'Every line from the video, and it makes the spends table for you if you missed Ep 08' }
    ] },
  { n: 5,  mods: [2],    t: 'Subqueries and clean data', first: 14, show: 3, eps: { 1: 'Subqueries: a query inside a query', 2: 'Clean messy data: LENGTH, TRIM and REPLACE', 3: 'Change data safely: UPDATE and DELETE' }, files: [   // SQL ran longer than the first plan, so Week 5 is SQL now and starts at Ep 14 (Ep 13 sits in Week 4)
      { ep: 1, name: 'Ep14_subqueries.pdf', href: 'files/week-05/Ep14_subqueries.pdf', type: 'PDF', note: 'Ep 14 step sheet: the inner query on its own, putting it inside WHERE, above average with >, two errors to watch for, and your turn with the answer' },
      { ep: 1, name: 'ep14_subqueries.sql', href: 'files/week-05/ep14_subqueries.sql', type: 'SQL', note: 'Every line from the video, and it makes the spends table for you if you missed Ep 08' },
      { ep: 2, name: 'Ep15_clean_data.pdf', href: 'files/week-05/Ep15_clean_data.pdf', type: 'PDF', note: 'Ep 15 step sheet: the deliveries table, the wrong answer, finding the hidden space with LENGTH, TRIM, two things to check, and your turn with the answer' },
      { ep: 2, name: 'ep15_clean_data.sql', href: 'files/week-05/ep15_clean_data.sql', type: 'SQL', note: 'Every line from the video, and it makes the deliveries table for you (8 rows, one hidden space)' },
      { ep: 3, name: 'Ep16_update_delete.pdf', href: 'files/week-05/Ep16_update_delete.pdf', type: 'PDF', note: 'Ep 16 step sheet: Error 1175 and why it saves you, adding a primary key, UPDATE with WHERE, the check, three errors to watch for, and your turn with the answer' },
      { ep: 3, name: 'ep16_update_delete.sql', href: 'files/week-05/ep16_update_delete.sql', type: 'SQL', note: 'Every line from the video, and it resets the deliveries table and switches Safe Updates on for you' }
    ] },
  { n: 6,  mods: [3],    project: 2, files: [] },
  { n: 7,  mods: [4],    files: [] },
  { n: 8,  mods: [5],    files: [] },
  { n: 9,  mods: [5],    project: 3, files: [] },
  { n: 10, mods: [6],    files: [] },
  { n: 11, mods: [6, 7], project: 4, files: [] },
  { n: 12, mods: [8],    project: 5, files: [] }
];
window.WEEK_ENC = ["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"];

/* Free packs that are open to everyone right now (from earlier reels). */
window.PACKS = [
  {
    id: 'pack-01', keyword: 'PACK1', title: 'SQL Practice Pack 01', question: 'Who are our customers?',
    blurb: 'Two tables, one story. Recreate the reel, then answer five questions a manager would really ask: monthly growth, the best city, repeat customers, top-10 ties and customers who never bought.',
    tags: ['SQL', 'GROUP BY', 'JOINs'], rows: '1,240 customers · 1,885 orders',
    files: [
      { name: 'AnalytixAI_SQL_Practice_Pack_01.pdf', href: 'files/pack-01/AnalytixAI_SQL_Practice_Pack_01.pdf', type: 'PDF', note: '9-page guide with questions and answers' },
      { name: 'customers.csv', href: 'files/pack-01/customers.csv', type: 'CSV', note: 'customer_id, name, city' },
      { name: 'orders.csv', href: 'files/pack-01/orders.csv', type: 'CSV', note: 'order_id, customer_id, order_date, amount' },
      { name: 'sales_db.sql', href: 'files/pack-01/sales_db.sql', type: 'SQL', note: 'Builds both tables in MySQL 8 or MariaDB (run it in MySQL Workbench)' },
      { name: 'Pack_01_all_files.zip', href: 'files/pack-01/Pack_01_all_files.zip', type: 'ZIP', note: 'Everything above in one download', all: true }
    ]
  },
  {
    id: 'pack-02', keyword: 'PACK2', title: 'SQL Practice Pack 02', question: 'How much did we really earn?',
    blurb: 'One orders table, four kinds of order. Use WHERE to find pending orders, the biggest orders, what July really earned, where the rest of August went, and why a colleague’s number is bigger than yours.',
    tags: ['SQL', 'WHERE', 'Filtering'], rows: '1,240 customers · 2,250 orders',
    files: [
      { name: 'AnalytixAI_SQL_Practice_Pack_02.pdf', href: 'files/pack-02/AnalytixAI_SQL_Practice_Pack_02.pdf', type: 'PDF', note: '9-page guide with questions and answers' },
      { name: 'customers.csv', href: 'files/pack-02/customers.csv', type: 'CSV', note: 'customer_id, name, city' },
      { name: 'orders.csv', href: 'files/pack-02/orders.csv', type: 'CSV', note: 'order_id, customer_id, order_date, amount, status' },
      { name: 'sales_db_02.sql', href: 'files/pack-02/sales_db_02.sql', type: 'SQL', note: 'Builds both tables in MySQL 8 or MariaDB (run it in MySQL Workbench)' },
      { name: 'Pack_02_all_files.zip', href: 'files/pack-02/Pack_02_all_files.zip', type: 'ZIP', note: 'Everything above in one download', all: true }
    ]
  }
];

/* Learner showcase. Add approved entries here (newest first):
   { name, project, week, tools: [], insight, link, linkedin } */
window.SHOWCASE = [];

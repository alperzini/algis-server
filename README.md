This script takes our raw CSV from the Data Scientist, cleans + normalizes the data, fills in missing fields (device, country, currency, etc.), and generates a clean seed.sql file that can be safely imported into MySQL.
Requirements:
npm install csv-parser

You must also have:
1. Node.js installed
2. MySQL installed (or Docker MySQL running)
3. A database named aigis (or whichever you're using)

First Step:
Place the CSV and the script in the root folder:
utils/
  generateSeed.js
  credit_fraud_dashboard_last_6_months.csv

The seed script automatically looks for:
./credit_fraud_dashboard_last_6_months.csv

Second Step:
set the current folder to utils in the terminal:
cd utils

Third Step:
Generate the SQL Seed File
node generateSeed.js

If successful, you'll see:
seed.sql generated successfully!

You now have seed.sql in the utils folder

Forth Step:
Import the Seed Into MySQL:
mysql -u root -p aigis < seed.sql

Fifth Step:
mySQL transactions table testing:

Show the first 10 rows:
SELECT * FROM transactions LIMIT 10;

Show the last 10 rows:
SELECT * FROM transactions ORDER BY id DESC LIMIT 10;

View data ordered by timestamp:
SELECT * 
FROM transactions
ORDER BY transaction_datetime DESC
LIMIT 20;

Count how many rows imported:
SELECT COUNT(*) FROM transactions;

Check risk bands:
SELECT risk_band, COUNT(*) 
FROM transactions 
GROUP BY risk_band;

Check recommended_action;
SELECT recommended_action, COUNT(*) 
FROM transactions 
GROUP BY recommended_action;

Check your generated random fields;
SELECT device, COUNT(*) FROM transactions GROUP BY device;



// ADD STATUS COLUMN
1.
USE aigis;

2.
DESCRIBE transactions;
You’ll see all the columns. Right now there is no status.


3.
ALTER TABLE transactions
  ADD COLUMN status VARCHAR(50) NULL AFTER recommended_action,
  ADD COLUMN notify VARCHAR(100) NULL AFTER status,
  ADD COLUMN escalation_reason VARCHAR(255) NULL AFTER notify,
  ADD COLUMN comment VARCHAR(255) NULL AFTER escalation_reason;

  4.
  DESCRIBE transactions;


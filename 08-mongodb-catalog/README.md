# 08. MongoDB Aggregation and Text Search

## Aim
Execute an aggregation pipeline and illustrate full-text search on catalog documents.

## Run
Ensure MongoDB is running:
```bash
mongosh --file aggregation.js
```

## Expected output / verification
Text search returns JavaScript Guide, React Handbook and Node.js Guide with relevance scores. Category aggregation: Books count 3, total 1650, average 550; Electronics count 2, total 2000, average 1000. Final text search group: Books count 3, total 1650.

## Understand the code
createIndex({ name: "text", description: "text" }) enables $text search. $match filters documents and must be the first stage when using $text. $project selects/creates fields. $group groups documents and computes counts/totals. $sort orders documents.

## Viva
**What is an aggregation pipeline?** A sequence of stages transforming collections.

**What is a text index?** An index that allows keyword text search.

**$match vs $group?** Filter documents vs aggregate them by a key.

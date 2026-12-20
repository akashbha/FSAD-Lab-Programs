// Run: mongosh --file aggregation.js
const catalog = db.getSiblingDB('fsad_lab_catalog').products;
const sample = [
  { _id: 1, name: 'JavaScript Guide', description: 'Learn web programming with JavaScript', category: 'Books', price: 450 },
  { _id: 2, name: 'React Handbook', description: 'Build web apps with React and JavaScript', category: 'Books', price: 650 },
  { _id: 3, name: 'Wireless Mouse', description: 'Portable computer mouse', category: 'Electronics', price: 800 },
  { _id: 4, name: 'Webcam', description: 'USB camera for meetings', category: 'Electronics', price: 1200 },
  { _id: 5, name: 'Node.js Guide', description: 'Server-side JavaScript programming', category: 'Books', price: 550 }
];
sample.forEach(product => catalog.replaceOne({ _id: product._id }, product, { upsert: true }));
catalog.createIndex({ name: 'text', description: 'text' });

print('Text search for JavaScript (highest relevance first)');
printjson(catalog.aggregate([
  { $match: { $text: { $search: 'JavaScript' } } },
  { $project: { name: 1, category: 1, price: 1, score: { $meta: 'textScore' } } },
  { $sort: { score: -1, _id: 1 } }
]).toArray());

print('\nCategory totals: match, group, sort, project');
printjson(catalog.aggregate([
  { $match: { price: { $gte: 450 } } },
  { $group: { _id: '$category', count: { $sum: 1 }, averagePrice: { $avg: '$price' }, totalPrice: { $sum: '$price' } } },
  { $sort: { totalPrice: -1 } },
  { $project: { _id: 0, category: '$_id', count: 1, averagePrice: 1, totalPrice: 1 } }
]).toArray());

print('\nJavaScript catalog items grouped by category');
printjson(catalog.aggregate([
  { $match: { $text: { $search: 'JavaScript' } } },
  { $group: { _id: '$category', count: { $sum: 1 }, totalPrice: { $sum: '$price' } } }
]).toArray());

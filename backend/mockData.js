// mockData.js
const { v4: uuidv4 } = require('uuid');


const sessions = [
{
id: uuidv4(),
title: 'Sample session — Demo Data',
createdAt: new Date().toISOString(),
},
];


const conversations = {};


// seed a conversation for the sample session
conversations[sessions[0].id] = [
{ role: 'system', text: 'Welcome to the mock chat.' },
{ role: 'user', text: 'Show me a sample table of sales.' },
{
role: 'assistant',
text: 'Here is a small sales table for Q1.',
structured: {
headers: ['Product', 'Units', 'Revenue'],
rows: [
['Alpha', 120, 2400],
['Beta', 80, 1600],
['Gamma', 200, 5000],
],
},
},
];


module.exports = { sessions, conversations };
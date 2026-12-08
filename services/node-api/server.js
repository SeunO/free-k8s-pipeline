const express = require('express');
const app = express();
app.get('/healthz', (req, res) => res.status(200).json({ status: 'ok', service: 'node-api' }));
app.get('/', (req, res) => res.json({ message: 'Hardened Node.js API running on free K8s' }));
app.listen(3000, '0.0.0.0', () => console.log('Node API listening on 3000'));

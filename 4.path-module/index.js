const path = require('path');
console.log('Directory name', path.dirname(__filename));
console.log('File name', path.basename(__filename));
console.log('Ext name', path.extname(__filename));

const joinPath = path.join('/user', 'documents', 'hello')
console.log('Joint path', joinPath);

const resolvePath = path.resolve('user', 'docs', 'node');
console.log('Resolve path', resolvePath);

const normalizePath = path.normalize('/user/.docs/../node/project')
console.log('Normalize path', normalizePath)
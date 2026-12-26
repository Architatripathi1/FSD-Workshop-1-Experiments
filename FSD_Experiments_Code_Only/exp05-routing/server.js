const http = require('http');

let students = [
  { id: 1, name: 'Aarav', age: 20 }
];

const server = http.createServer((req, res) => {
  const { method, url } = req;
  res.setHeader('Content-Type', 'application/json');

  // GET /students
  if (method === 'GET' && url === '/students') {
    res.statusCode = 200;
    return res.end(JSON.stringify(students));
  }

  // POST /students
  if (method === 'POST' && url === '/students') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        if (!data.name || !data.age) {
          res.statusCode = 400;
          return res.end(JSON.stringify({ error: 'Name and age are required' }));
        }
        const newStudent = { id: Date.now(), name: data.name, age: data.age };
        students.push(newStudent);
        res.statusCode = 201;
        res.end(JSON.stringify(newStudent));
      } catch {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }

  // PUT /students/:id
  if (method === 'PUT' && url.startsWith('/students/')) {
    const id = Number(url.split('/')[2]);
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const index = students.findIndex((s) => s.id === id);
        if (index === -1) {
          res.statusCode = 404;
          return res.end(JSON.stringify({ error: 'Student not found' }));
        }
        students[index] = {
          ...students[index],
          name: data.name ?? students[index].name,
          age: data.age ?? students[index].age
        };
        res.statusCode = 200;
        res.end(JSON.stringify(students[index]));
      } catch {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }

  // DELETE /students/:id
  if (method === 'DELETE' && url.startsWith('/students/')) {
    const id = Number(url.split('/')[2]);
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ error: 'Student not found' }));
    }
    students.splice(index, 1);
    res.statusCode = 200;
    return res.end(JSON.stringify({ message: 'Student deleted' }));
  }

  // 404 Not Found
  res.statusCode = 404;
  res.end(JSON.stringify({ error: 'Route not found' }));
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

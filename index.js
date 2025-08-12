const express = require('express')
const app = express()
const cors = require('cors');
const port = 5000 
const db = require('./db');

app.use(express.json()); 
app.use(cors())

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/users', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
      if (err) {
        console.error('Error fetching users:', err);
        res.status(500).json({ error: 'Database error' });
      } else {
        res.json(results);
      }
    });
  });

  app.get('/courses', (req, res) => {
    db.query('SELECT * FROM courses', (err, results) => {
      if (err) {
        console.error('Error fetching users:', err);
        res.status(500).json({ error: 'Database error' });
      } else {
        res.json(results);
      }
    });
  });

  // ✅ CREATE a new course
  app.post('/courses', (req, res) => {
    const { title, description, price, image } = req.body;
  
    db.query(
      'INSERT INTO courses (title, description, price, image) VALUES (?, ?, ?, ?)',
      [title, description, price, image],
      (err, result) => {
        if (err) {
          console.error('Error creating course:', err);
          res.status(500).json({ error: 'Database error' });
        } else {
          res.status(201).json({ message: 'Course created', id: result.insertId });
        }
      }
    );
  });
  

// ✅ UPDATE a course
app.put('/courses/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, image } = req.body;
  db.query(
    'UPDATE courses SET title = ?, description = ?, image = ? WHERE id = ?',
    [title, description, image, id],
    (err, result) => {
      if (err) {
        console.error('Error updating course:', err);
        res.status(500).json({ error: 'Database error' });
      } else if (result.affectedRows === 0) {
        res.status(404).json({ error: 'Course not found' });
      } else {
        res.json({ message: 'Course updated' });
      }
    }
  );
});

// ✅ DELETE a course
app.delete('/courses/:title', (req, res) => {
  const { title } = req.params;
  db.query('DELETE FROM courses WHERE title = ?', [title], (err, result) => {
    if (err) {
      console.error('Error deleting course:', err);
      res.status(500).json({ error: 'Database error' });
    } else if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Course not found' });
    } else {
      res.json({ message: 'Course deleted' });
    }
  });
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

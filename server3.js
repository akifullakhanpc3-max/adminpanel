import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';

const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());

    console.log("Connecting to the database...");
//connect to mysql database
const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});
console.log("Connected to the database.");


app.post('/login', (req, res) => {
    const { username, password } = req.body;
    console.log("Login attempt for user:", username);

    // 1️⃣ Check if username exists
    const queryUser = 'SELECT * FROM admin WHERE username = ?';
    db.query(queryUser, [username], (err, result) => {
        if (err) return res.json({ success: false, error: err });

        if (result.length === 0) {
            // Username does not exist
            res.json({ success: false, message: 'Username does not exist' });
        } else {
            // Username exists, check password
            console.log("User found:", result[0].Password);
            if (result[0].Password === password) {
                res.json({ success: true, message: 'Login successful!', user: username });
            } else {
                res.json({ success: false, message: 'Incorrect password' });
            }
        }
    });
});

app.get('/fooditems', (req, res) => {
    const query = 'SELECT * FROM fooditems';
    db.query(query, (err, results) => {
        if (err) return res.json({success:false, error: err });
        res.json({success:true ,data:results});
    });
});

app.delete('/deleteitems', (req, res) => {
    const { id } = req.body;
    console.log("Delete request for food item ID:", id);
    const query = 'DELETE FROM fooditems WHERE id = ?';
    db.query(query, [id], (err, result) => {
        if (err) return res.json({ success: false, error: err });
        res.json({ success: true });
    });
});
// Add new food item
app.post('/fooditems', (req, res) => {
    const { fname, fimage, fprice, fcategory } = req.body;

    if (!fname || !fimage || !fprice || !fcategory) {
        return res.json({ success: false, message: 'All fields are required!' });
    }

    const query = 'INSERT INTO fooditems (fname, fimage, fprice, fcategory) VALUES (?, ?, ?, ?)';
    db.query(query, [fname, fimage, fprice, fcategory], (err, result) => {
        if (err) return res.json({ success: false, error: err });
        res.json({ success: true, message: 'Food item added successfully!' });
    });
});

app.put('/updateitems', (req, res) => {
    const { fname, fimage, fprice, fcategory,id } = req.body;
    console.log("Update request for food item ID:", id);
    const query = 'UPDATE fooditems SET fname=?, fimage=?, fprice=?, fcategory=? WHERE id=?';
    db.query(query, [fname, fimage, fprice, fcategory, id], (err, result) => {
        if (err) return res.json({ success: false, error: err });
        res.json({ success: true, message: 'Item updated successfully!' });
    });
});




app.listen(port, () => console.log(`Server running on port ${port}`));

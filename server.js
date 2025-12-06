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
    host: 'localhost',
    user:'root',  
    password:'root',
    database:'hotel_management'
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

app.get('/category', (req, res) => {
    const query = 'SELECT * FROM category';
    db.query(query, (err, results) => {
        if (err) return res.json({success:false, error: err });
        res.json({success:true ,data:results});
    });
});
app.get('/categories', (req, res) => {
    const query = 'SELECT id, name FROM categorynames';
    db.query(query, (err, results) => {
        if (err) return res.json({ success: false, error: err });
        res.json({ success: true, data: results });
    });
    console.log("Fetched categories" );
});

app.post('/addcategory',(req,res)=>{
    const { name,image }=req.body;
    console.log("Add category request:", name,image);
    if(!name || !image){
        return res.json({success:false,message:'All fields are required!'});
    }
    const query='INSERT INTO category (name,image) VALUES (?,?)';
    const query2='INSERT INTO categorynames (name) VALUES (?)';
    db.query(query,[name,image],(err,result)=>{
        if(err) return req.json({success:false,error:err});
        db.query(query2,[name],(err,result)=>{
            if(err) return res.json({success:false,error:err});
            res.json({success:true,message:'Category added successfully!'});
            console.log("Category name added to categorynames table");
            
        });
    });
    
});
app.delete('/deletecategory', (req, res) => {
    const {  name } = req.body;
    console.log("Delete request for category:", name);

    const query1 = 'DELETE FROM category WHERE name = ?';
    const query2 = 'DELETE FROM categorynames WHERE name = ?';

    // First delete from category
    db.query(query1, [name], (err1, result1) => {
        if (err1) {
            console.error("Error deleting from category:", err1);
            return res.status(500).json({ success: false, error: err1 });
        }

        console.log("Deleted from category:", result1.affectedRows);

        // Then delete from categorynames
        db.query(query2, [name], (err2, result2) => {
            if (err2) {
                console.error("Error deleting from categorynames:", err2);
                return res.status(500).json({ success: false, error: err2 });
            }

            console.log("Deleted from categorynames:", result2.affectedRows);
            res.json({ success: true, message: "Category deleted successfully" });
        });
    });
});
app.get('/orders', (req, res) => {
    res.send('Hotel Management Server is running');
});
app.listen(port, () => console.log(`Server running on port ${port}`));

const express = require("express");
const app = express();
const path = require("path");
const mysql = require("mysql2");
const uuid = require("uuid");
const uuidv4 = uuid.v4;
const methodOverride = require("method-override");

const port = 8080;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.static(path.join(__dirname, "/public")));

app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.use(methodOverride("_method"));

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'bookmark',
    password: 'Sankalp@2225'
})

app.listen(port, () => {
    console.log(`App is listening at port ${port}`);
})

//Home Route
app.get('/', (req, res) => {
    let q = "SELECT * FROM bookmarks";
    connection.query(q, (err, data) => {
        if(err) {
            res.status(500).send("some error in database");
        }
        res.render("home.ejs", {data});
    })
})

//Add Route
app.post('/bookmark', (req, res) => {
    let {name, url} = req.body;
    let id = uuidv4();
    let bookmark = [id, name, url];

    let q = "INSERT INTO bookmarks (id, name, url) VALUES (?, ?, ?)";
    connection.query(q, bookmark, (err, result) => {
        if(err) {
            res.status(500).send("Some error in database");
        }
        res.redirect('/');
    })
})

//Delete Route
app.delete('/bookmark/:id', (req, res) => {
    let {id} = req.params;
    let q = "DELETE FROM bookmarks WHERE id = ?";

    connection.query(q, [id], (err, result) => {
        if(err) {
            res.status(500).send("some error in database");
        }
        res.redirect('/');
    })
})
require('dotenv').config();

const express = require("express");
const mysql = require('mysql2');
const { faker } = require('@faker-js/faker')
const session = require("express-session");
var uuid = require('uuid-random');
const app = express();
var methodOverride = require('method-override');

app.use(express.static("public"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(methodOverride('_method'));



const connection = mysql.createConnection({
    
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD
});


const port = 8080;

app.listen(port, () => {
    console.log("server activated");
});

app.get("/", (req, res) => {
    res.render("home");
});

app.get("/lessons", (req, res) => {
    res.render("lessons");
});

app.get("/leagues", (req, res) => {
    res.render("leagues");
})

app.get("/req/success", (req, res) => {
    res.render("confirmation.ejs");
})
app.post("/req/success", (req, res) => {
    console.log(req.body);

    let { name, phone, time, message } = req.body;

    let q1 = "SELECT COUNT(*) AS count FROM INFO WHERE contact_number = ?";

    connection.query(q1, [phone], function (err, results) {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({ message: "Database error." });
        }

        console.log(results);
        let count = results[0].count;

        if (count > 0) {
            return res.status(409).json({ message: "This number has already been submitted." });
        }


        else {
            let assigned_uuid = faker.string.uuid();

            let q2 = "INSERT INTO INFO (uuid, name, contact_number, time , msg ) VALUES (?, ?, ?, ?, ?)";
            let data = [assigned_uuid, name, phone, time, message];
            connection.query(
                q2, data,
                function (err, results) {
                    if (err) {
                        console.error("Database insertion error:", err);
                        return res.status(500).json({ message: "Could not save submission." });
                    }
                    console.log("Insert successful:", results);
                    res.redirect(`/req/success?id=${assigned_uuid}`);
                }
            );


        }
    })
})


app.use(session({
    secret: uuid(),
    resave: false,
    saveUninitialized: true
}));

function protected_route(req, res, next) {

    if (req.session.isAdmin) {
        next();
    }

    else {
        redirect("/admin/login");
    }
}

app.get("/admin/login", (req, res) => {
    res.render("login"  , {error : ""});
})


app.post("/admin/login", (req, res) => {
    const {username , password} = req.body;

    let query= " select * from admin where username = ? && password = ?";

    connection.query(query , [username , password] ,(err, results)=>{

        if(err){
            res.render("login" , {error : "A server error occurred. Please try again later. "})

        }

        else{
            if(results.length>0){
                req.session.isAdmin = true;
                res.redirect("/dashboard");
            }

            else{
               res.render("login", { error: 'Username or password is wrong' });}
        }
})
})

app.get("/dashboard" , (req,res) =>{
    if(!req.session.isAdmin){
        res.redirect("/admin/login");
    }

    else{

        let q = "select * from info ";

        connection.query(q ,(err , results)=>{
            if(err){
                res.render("login" , {error : "There is something wrong"})

            }

            else{
                res.render("dashboard" , {results});  
               }
        })



    }
})

app.get("/admin/logout" , (req,res)=>{
    req.session.destroy((err)=>{
        if(err){
            console.log("Error destroying session: " ,err);
            return res.redirect("/admin/dashboard");
        }
    })

    res.redirect("/admin/login");

})

app.delete("/admin/delete/:uuid" , (req, res)=>{
    let uuid = req.params.uuid;
    let q = `DELETE FROM INFO WHERE uuid = "${uuid}"`;
    console.log(q);

    connection.query(q , (err , result)=>{
        if(err){
                res.send("Database is giving error");

            }

            else{
                console.log(result);
                res.redirect("/dashboard");  
               }

    })
})







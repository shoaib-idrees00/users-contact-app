import express from "express";
const app = express();




import contactRoutes from './routes/contactsRoutes.js';
 

// Database Connection
import { connectDB } from "./config/database.js";

const PORT = process.env.PORT

connectDB();


//MIDDLEWARE
//here we will use three middlewares

//this middleware tells that our view engine is ejs
app.set('view engine', 'ejs');
// this middleware will tells all of the routes written beloow can accept the data the data of the form as a request, by writing this middleware we can accept html form data in this expressjs project
app.use(express.urlencoded({extended:false}));
//this middleware will tells which folder we use for our static files(css foles, images etc), this below line tells we use a folder by the name of public for our staatic files 
app.use(express.static('public')); 

// we created 2 folders for ejs and for static files(views, public) and in the public folder we will create four files(homepage, addcontact, updatecontact, togetsinglecontactinformation)

//Routes
app.use('/', contactRoutes);



app.listen(PORT, ()=>{
    console.log(`Project is running on the port number ${PORT}.`)
});
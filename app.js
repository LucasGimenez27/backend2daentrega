import express from "express";
import { engine } from "express-handlebars";
import viewsRouter from "./routes/views.router.js"


const app = express();
const PORT = 8080;

app.engine("handlebars", engine());
app.set('views', './views')
app.set("view engine", "handlebars");


app.use(express.json())
app.use(express.urlencoded({extended:true}));


app.use('/', viewsRouter);

app.listen(PORT, ()=>{
    console.log(`El servidor esta corriendo en http://localhost:${PORT}`)
})


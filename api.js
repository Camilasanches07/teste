import express from "express"
import moongose from "mongoose"
import bcrypt from "bcrypt"
import db from "./config/db.js"
import routes from './config/routes.js'


db.on("connected", function () { //"on" efento de ficar ouvindo
    console.log("connected!");
});

db.on("disconnected", function () {
    console.log("disconnected!");
});

db.on("error", function (error) {
    console.log('Connection error: ' + error);
});

const app = express() //Função "listen" usada para rodar o servidor. Espera 2 parâmetros, um a porta e outro uma função de callback para ser executada quando o servidor inicializar

app.use(express.json())

routes(app)

app.listen(3000, () => {
    console.log("Server running on port 3000")
}) 


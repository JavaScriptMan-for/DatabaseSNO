import express, {Request, Response, Express} from "express"
import mongoose from "mongoose";
import dotenv from "dotenv"
import path from "path";

import student_route from "./routes/students.route"

const app: Express = express();

dotenv.config();
const PORT = process.env.PORT || 5000;
const BASE_URL = process.env.BASE_URL || ''

app.use(express.json())

//Rotes
app.use('/api', student_route)
app.use(express.static(path.resolve(__dirname,  "..", "client", 'dist')))

app.use((req: Request, res: Response) => {
        res.sendFile(path.resolve(__dirname,  "..", "client", 'dist', 'index.html'))
})

async function StartServer() {
    console.log("Подключение к базе данных...")
    await mongoose.connect(BASE_URL, { dbName: 'database' })
        .then(() => console.log("Успешное подключение к базе данных."))
        .catch((err) => console.log('Ошибка при подключении к базе данных.', err))
    app.listen(PORT, () => {
        console.log("Сервер запущен");
    })
}
StartServer()
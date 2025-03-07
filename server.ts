import express, {Request, Response, Express} from "express"
import mainRouter from "./routes/main.route"

const app: Express = express();

app.use(express.json())

//Rotes
app.use('/api', mainRouter)


app.listen(5000, () => {
    console.log("Сервер запущен");
})
import express from "express";
import { taskRouter } from "./routes/task.routes";

const app = express();
app.use(express.json());
app.use(taskRouter);

app.listen(3000, () => {
    console.log("API rodando na porta 3000")
});
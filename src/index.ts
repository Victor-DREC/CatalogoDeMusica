import express,  {type Request, type Response} from 'express';

const app = express();
const PORT = 3001;

app.use(express.json());

app.listen(PORT, ()=>{
    console.log("Servidor corriendo en el puerto: ", PORT);
})
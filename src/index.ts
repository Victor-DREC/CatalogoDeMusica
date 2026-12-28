import express,  {type Request, type Response} from 'express';
import albumesRouter from "./routers/albunes.js";
import cancionesRouter from "./routers/canciones.js";

const app = express();
const PORT = 3001;

app.use(express.json());

app.use('/albumes', albumesRouter);
app.use('/canciones', cancionesRouter);

app.listen(PORT, ()=>{
    console.log("Servidor corriendo en el puerto: ", PORT);
})
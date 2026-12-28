import { Router } from 'express';
import {
  crearCancion,
  obtenerCanciones,
  eliminarCancion,
} from "../controllers/cancion.controller.js";

const router = Router();

router.post('/', crearCancion);
router.get('/', obtenerCanciones);
router.delete('/:id', eliminarCancion);

export default router;
import { Router } from 'express';
import { crearAlbum, eliminarAlbum, obtenerAlbumes } from "../controllers/albun.controller.js";

const router = Router();

router.post('/', crearAlbum);
router.get('/', obtenerAlbumes);
router.delete('/:id', eliminarAlbum);

export default router;
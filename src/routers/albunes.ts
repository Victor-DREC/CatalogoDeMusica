import { Router } from 'express';
import { crearAlbum, obtenerAlbumes } from "../controllers/albun.controller.js";

const router = Router();

router.post('/', crearAlbum);
router.get('/', obtenerAlbumes);

export default router;
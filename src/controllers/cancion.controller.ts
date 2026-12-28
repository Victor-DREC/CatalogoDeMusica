import { type Request, type Response } from "express";
import  prisma  from "../database/prisma.js";

export const crearCancion = async (req: Request, res: Response) => {
  try {
    const { titulo, duracion, albumId } = req.body;

    if (!titulo || typeof duracion !== 'number' || typeof albumId !== 'number') {
      res.status(400).json({ error: 'titulo, duracion y albumId (números) son obligatorios' });
      return;
    }

    const albumExiste = await prisma.album.findUnique({ where: { id: albumId } });
    if (!albumExiste) {
      res.status(404).json({ error: 'El álbum indicado no existe' });
      return;
    }

    const cancion = await prisma.cancion.create({
      data: { titulo, duracion, albumId },
    });

    res.status(201).json(cancion);
  } catch (error) {
    console.error('Error al crear canción:', error);
    res.status(500).json({ error: 'Error interno al crear la canción' });
  }
};

export const obtenerCanciones = async (_req: Request, res: Response) => {
  try {
    const canciones = await prisma.cancion.findMany({
      orderBy: { id: 'asc' },
    });

    res.status(200).json(canciones);
  } catch (error) {
    console.error('Error al obtener canciones:', error);
    res.status(500).json({ error: 'Error interno al obtener las canciones' });
  }
};

export const eliminarCancion = async (req: Request, res: Response)=> {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      res.status(400).json({ error: 'ID inválido' });
      return;
    }

    const existente = await prisma.cancion.findUnique({ where: { id } });
    if (!existente) {
      res.status(404).json({ error: 'Canción no encontrada' });
      return;
    }

    await prisma.cancion.delete({ where: { id } });

    res.status(200).json({ mensaje: 'Canción eliminada correctamente' });
  } catch (error) {
    console.error('Error al eliminar canción:', error);
    res.status(500).json({ error: 'Error interno al eliminar la canción' });
  }
};
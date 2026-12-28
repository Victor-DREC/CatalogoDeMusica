import { type Request, type Response } from "express";
import  prisma  from "../database/prisma.js";

export const crearAlbum = async (req: Request, res: Response) => {
  try {
    const { titulo, artista, anio } = req.body;

    if (!titulo || !artista || typeof anio !== 'number') {
      res.status(400).json({ error: 'titulo, artista y anio (número) son obligatorios' });
      return;
    }

    const album = await prisma.album.create({
      data: { titulo, artista, anio },
    });

    res.status(201).json(album);
  } catch (error) {
    console.error('Error al crear álbum:', error);
    res.status(500).json({ error: 'Error interno al crear el álbum' });
  }
};

export const obtenerAlbumes = async (_req: Request, res: Response)=> {
  try {
    const albumes = await prisma.album.findMany({
      include: { canciones: true },
      orderBy: { id: 'asc' },
    });

    res.status(200).json(albumes);
  } catch (error) {
    console.error('Error al obtener álbumes:', error);
    res.status(500).json({ error: 'Error interno al obtener los álbumes' });
  }
};
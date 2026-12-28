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

export const eliminarAlbum = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      res.status(400).json({ error: 'ID inválido' });
      return;
    }

    const existente = await prisma.album.findUnique({ where: { id } });
    if (!existente) {
      res.status(404).json({ error: 'Álbum no encontrado' });
      return;
    }

    await prisma.album.delete({ where: { id } });

    res.status(200).json({ mensaje: 'Álbum y sus canciones eliminados correctamente' });
  } catch (error) {
    console.error('Error al eliminar álbum:', error);
    res.status(500).json({ error: 'Error interno al eliminar el álbum' });
  }
};
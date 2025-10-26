// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Obtener todas las confederaciones
app.get("/api/confederaciones", async (req, res) => {
  try {
    const confederaciones = await prisma.confederacion.findMany({
      include: { equipos: true },
    });
    res.json(confederaciones);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener las confederaciones" });
  }
});

// Crear una nueva confederación
app.post("/api/confederaciones", async (req, res) => {
  try {
    const { nombre } = req.body;
    if (!nombre) {
      return res.status(400).json({ error: "El nombre es obligatorio" });
    }

    const nueva = await prisma.confederacion.create({
      data: { nombre },
    });

    res.status(201).json(nueva);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear la confederación" });
  }
});

// Obtener todos los equipos
app.get("/api/equipos", async (req, res) => {
  try {
    const equipos = await prisma.equipo.findMany({
      include: { confederacion: true, jugadores: true },
    });
    res.json(equipos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener los equipos" });
  }
});

// Crear un nuevo equipo
app.post("/api/equipos", async (req, res) => {
  try {
    const { pais, confederacionId, escudoURL, campeonatosMundial } = req.body;

    if (!confederacionId) {
      return res
        .status(400)
        .json({ error: "El confederacionId es obligatorio" });
    }

    const nuevoEquipo = await prisma.equipo.create({
      data: {
        pais: pais || null,
        confederacionId,
        escudoURL: escudoURL || "https://via.placeholder.com/150",
        campeonatosMundial: campeonatosMundial || 0,
      },
    });

    res.status(201).json(nuevoEquipo);
  } catch (error) {
    console.error(error);
    if (error.code === "P2003") {
      res.status(400).json({ error: "Confederación no existente" });
    } else {
      res.status(500).json({ error: "Error al crear el equipo" });
    }
  }
});

// Actualizar equipo
app.put("/api/equipos/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const { pais, escudoURL, campeonatosMundial } = req.body;
  try {
    const actualizado = await prisma.equipo.update({
      where: { id },
      data: { pais, escudoURL, campeonatosMundial },
    });
    res.json(actualizado);
  } catch (error) {
    console.error(error);
    res.status(404).json({ error: "Equipo no encontrado" });
  }
});

// Eliminar equipo
app.delete("/api/equipos/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await prisma.equipo.delete({ where: { id } });
    res.json({ mensaje: "Equipo eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(404).json({ error: "Equipo no encontrado" });
  }
});

// Obtener todos los jugadores
app.get("/api/jugadores", async (req, res) => {
  try {
    const jugadores = await prisma.jugador.findMany({
      include: { equipo: true },
    });
    res.json(jugadores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener los jugadores" });
  }
});

// Crear un nuevo jugador
app.post("/api/jugadores", async (req, res) => {
  try {
    const {
      nombre,
      edad,
      equipoId,
      imagenURL,
      dribling,
      velocidad,
      regate,
      tiro,
      defensa,
      pase,
    } = req.body;

    if (!nombre || !equipoId) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    const nuevoJugador = await prisma.jugador.create({
      data: {
        nombre,
        edad: edad || 20,
        equipoId,
        imagenURL: imagenURL || "https://via.placeholder.com/100",
        dribling: dribling || 0,
        velocidad: velocidad || 0,
        regate: regate || 0,
        tiro: tiro || 0,
        defensa: defensa || 0,
        pase: pase || 0,
      },
    });

    res.status(201).json(nuevoJugador);
  } catch (error) {
    console.error(error);
    if (error.code === "P2003") {
      res.status(400).json({ error: "El equipo no existe" });
    } else {
      res.status(500).json({ error: "Error al crear el jugador" });
    }
  }
});

// Actualizar jugador
app.put("/api/jugadores/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const {
    nombre,
    edad,
    imagenURL,
    dribling,
    velocidad,
    regate,
    tiro,
    defensa,
    pase,
  } = req.body;
  try {
    const actualizado = await prisma.jugador.update({
      where: { id },
      data: {
        nombre,
        edad,
        imagenURL,
        dribling,
        velocidad,
        regate,
        tiro,
        defensa,
        pase,
      },
    });
    res.json(actualizado);
  } catch (error) {
    console.error(error);
    res.status(404).json({ error: "Jugador no encontrado" });
  }
});

// Eliminar jugador
app.delete("/api/jugadores/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await prisma.jugador.delete({ where: { id } });
    res.json({ mensaje: "Jugador eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(404).json({ error: "Jugador no encontrado" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

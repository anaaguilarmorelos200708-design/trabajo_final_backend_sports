const db = require('../config/db');

const juegoModel = {

    getAllJuego: async () => {
        const [rows] = await db.query(`
            SELECT
                j.id,
                j.nombre,
                j.tipo,
                j.estudio_dev,
                j.PLATAFORMA_id,
                j.clasificiacion_ESRB,
                j.plataformas_disponibles,
                j.numero_jugadores,
                j.existencias_inventario,
                p.nombre AS plataforma_nombre
            FROM JUEGO j
            LEFT JOIN PLATAFORMA p ON j.PLATAFORMA_id = p.id
        `);
        return rows;
    },

    createJuego: async (data) => {
        const { nombre, tipo, estudio_dev, PLATAFORMA_id } = data;

        const [result] = await db.query(
            `INSERT INTO JUEGO (nombre, tipo, estudio_dev, PLATAFORMA_id)
             VALUES (?, ?, ?, ?)`,
            [nombre, tipo, estudio_dev, PLATAFORMA_id]
        );

        return { 
            id: result.insertId, 
            nombre, 
            tipo, 
            estudio_dev, 
            PLATAFORMA_id 
        };
    },

    updateJuego: async (id, data) => {
        const { nombre, tipo, estudio_dev, PLATAFORMA_id } = data;

        await db.query(
            `UPDATE JUEGO
             SET nombre = ?, tipo = ?, estudio_dev = ?, PLATAFORMA_id = ?
             WHERE id = ?`,
            [nombre, tipo, estudio_dev, PLATAFORMA_id, id]
        );

        return { 
            id, 
            nombre, 
            tipo, 
            estudio_dev, 
            PLATAFORMA_id 
        };
    },

    deleteJuego: async (id) => {
        await db.query("DELETE FROM JUEGO WHERE id = ?", [id]);
        return { mensaje: "Juego eliminado" };
    }
};

module.exports = juegoModel;

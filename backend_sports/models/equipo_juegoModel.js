const db = require('../config/db');

const equipoModel = {

    getAllEquipo: async () => {
        const [rows] = await db.query(`
            SELECT
                e.id,
                e.nombre,
                e.horas,
                e.nivel,
                e.juego,
                e.JUEGO_id,
                j.nombre AS juego_nombre
            FROM EQUIPO_JUEGO e
            LEFT JOIN JUEGO j ON e.JUEGO_id = j.id
        `);
        return rows;
    },

    createEquipo: async (data) => {
        const { nombre, horas, nivel, JUEGO_id } = data;

        const [result] = await db.query(
            `INSERT INTO EQUIPO_JUEGO (nombre, horas, nivel, JUEGO_id)
             VALUES (?, ?, ?, ?)`,
            [nombre, horas, nivel, JUEGO_id]
        );

        return {
            id: result.insertId,
            nombre,
            horas,
            nivel,
            JUEGO_id
        };
    },

    updateEquipo: async (id, data) => {
        const { nombre, horas, nivel, JUEGO_id } = data;

        await db.query(
            `UPDATE EQUIPO_JUEGO
             SET nombre = ?, horas = ?, nivel = ?, JUEGO_id = ?
             WHERE id = ?`,
            [nombre, horas, nivel, JUEGO_id, id]
        );

        return {
            id,
            nombre,
            horas,
            nivel,
            JUEGO_id
        };
    },

    deleteEquipo: async (id) => {
        await db.query("DELETE FROM EQUIPO_JUEGO WHERE id = ?", [id]);
        return { mensaje: "Equipo eliminado" };
    }
};

module.exports = equipoModel;

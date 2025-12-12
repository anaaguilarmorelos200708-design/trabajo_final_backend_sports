const db = require('../config/db');

const plataformaModel = {

    getAllPlataforma: async () => {
        const [rows] = await db.query("SELECT * FROM PLATAFORMA");
        return rows;
    },

    createPlataforma: async (data) => {
        const { nombre, marca } = data;
        const [result] = await db.query(
            "INSERT INTO PLATAFORMA (nombre, marca) VALUES (?, ?)",
            [nombre, marca]
        );
        return { id: result.insertId, nombre, marca };
    },

    updatePlataforma: async (id, data) => {
        const { nombre, marca } = data;
        await db.query(
            "UPDATE PLATAFORMA SET nombre = ?, marca = ? WHERE id = ?",
            [nombre, marca, id]
        );
        return { id, nombre, marca };
    },

    deletePlataforma: async (id) => {
        await db.query("DELETE FROM PLATAFORMA WHERE id = ?", [id]);
        return { mensaje: "Plataforma eliminada" };
    }
};

module.exports = plataformaModel;
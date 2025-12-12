const Juego = require('../models/juegoModel');

const juegoService = {

    getAllJuego: async () => {
        return await Juego.getAllJuego();
    },

    createJuego: async (data) => {

        const nombre =
            data.nombre ||
            data.nombre_juego ||
            data.nombreJuego;

        const tipo =
            data.tipo ||
            data.tipo_juego ||
            data.tipoJuego;

        const estudio_dev =
            data.estudio_dev ||
            data.estudio ||
            data.desarrollador;

        const finalPlataformaId =
            data.PLATAFORMA_id ||
            data.plataforma_id ||
            data.plataformaId ||
            data.id_plataforma;

        if (!nombre || !finalPlataformaId) {
            throw new Error("Nombre y plataforma son obligatorios");
        }

        const payload = {
            nombre,
            tipo,
            estudio_dev,
            PLATAFORMA_id: finalPlataformaId
        };

        return await Juego.createJuego(payload);
    },

    updateJuego: async (id, data) => {
        const nombre =
            data.nombre ||
            data.nombre_juego ||
            data.nombreJuego;

        const tipo =
            data.tipo ||
            data.tipo_juego ||
            data.tipoJuego;

        const estudio_dev =
            data.estudio_dev ||
            data.estudio ||
            data.desarrollador;

        const finalPlataformaId =
            data.PLATAFORMA_id ||
            data.plataforma_id ||
            data.plataformaId ||
            data.id_plataforma;

        if (!nombre || !finalPlataformaId) {
            throw new Error("Nombre y plataforma son obligatorios");
        }

        const payload = {
            nombre,
            tipo,
            estudio_dev,
            PLATAFORMA_id: finalPlataformaId
        };

        return await Juego.updateJuego(id, payload);
    },

    deleteJuego: async (id) => {
        return await Juego.deleteJuego(id);
    }
};

module.exports = juegoService;
const Equipo = require('../models/equipo_juegoModel');

const equipoService = {

    getAllEquipo: async () => {
        return await Equipo.getAllEquipo();
    },

    createEquipo: async (data) => {

        const nombre =
            data.nombre ||
            data.nombre_equipo ||
            data.nombreEquipo;

        const horas =
            data.horas ||
            data.horas_entrenamiento;

        const nivel =
            data.nivel ||
            data.nivel_equipo ||
            data.nivelEquipo;

        const finalJuegoId =
            data.JUEGO_id ||
            data.juego_id ||
            data.juegoId ||
            data.id_juego;

        if (!nombre || !finalJuegoId) {
            throw new Error("Nombre y juego son obligatorios");
        }

        const payload = {
            nombre,
            horas,
            nivel,
            JUEGO_id: finalJuegoId
        };

        return await Equipo.createEquipo(payload);
    },

    updateEquipo: async (id, data) => {
        const nombre =
            data.nombre ||
            data.nombre_equipo ||
            data.nombreEquipo;

        const horas =
            data.horas ||
            data.horas_entrenamiento;

        const nivel =
            data.nivel ||
            data.nivel_equipo ||
            data.nivelEquipo;

        const finalJuegoId =
            data.JUEGO_id ||
            data.juego_id ||
            data.juegoId ||
            data.id_juego;

        if (!nombre || !finalJuegoId) {
            throw new Error("Nombre y juego son obligatorios");
        }

        const payload = {
            nombre,
            horas,
            nivel,
            JUEGO_id: finalJuegoId
        };

        return await Equipo.updateEquipo(id, payload);
    },

    deleteEquipo: async (id) => {
        return await Equipo.deleteEquipo(id);
    }
};

module.exports = equipoService;
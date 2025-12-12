const Plataforma = require('../models/plataformaModel');

const plataformaService = {

    getAllPlataforma: async () => {
        return await Plataforma.getAllPlataforma();
    },

    createPlataforma: async (data) => {
        if (!data.nombre || !data.marca)
            throw new Error("Nombre y marca son obligatorios");
        return await Plataforma.createPlataforma(data);
    },

    updatePlataforma: async (id, data) => {
        return await Plataforma.updatePlataforma(id, data);
    },

    deletePlataforma: async (id) => {
        return await Plataforma.deletePlataforma(id);
    }
};

module.exports = plataformaService;

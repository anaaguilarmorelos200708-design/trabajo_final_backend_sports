const express = require('express');
const router = express.Router();
const EquipoService = require('../services/equipo_juegoService');

router.get('/', async (req, res) => {
    try {
        res.json(await EquipoService.getAllEquipo());
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    try {
        res.status(201).json(await EquipoService.createEquipo(req.body));
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        res.json(await EquipoService.updateEquipo(req.params.id, req.body));
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        res.json(await EquipoService.deleteEquipo(req.params.id));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

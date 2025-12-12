const express = require('express');
const router = express.Router();
const JuegoService = require('../services/juegoService');

router.get('/', async (req, res) => {
    try {
        res.json(await JuegoService.getAllJuego());
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    try {
        res.status(201).json(await JuegoService.createJuego(req.body));
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        res.json(await JuegoService.updateJuego(req.params.id, req.body));
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        res.json(await JuegoService.deleteJuego(req.params.id));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

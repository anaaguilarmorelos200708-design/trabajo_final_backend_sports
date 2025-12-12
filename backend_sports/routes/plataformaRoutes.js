const express = require('express');
const router = express.Router();
const PlataformaService = require('../services/plataformaService');

router.get('/', async (req, res) => {
    try {
        res.json(await PlataformaService.getAllPlataforma());
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    try {
        res.status(201).json(await PlataformaService.createPlataforma(req.body));
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        res.json(await PlataformaService.updatePlataforma(req.params.id, req.body));
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        res.json(await PlataformaService.deletePlataforma(req.params.id));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
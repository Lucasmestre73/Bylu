const express = require('express');
const pageController = require('../controllers/pageController');

const router = express.Router();

router.get('/', pageController.showHome);
router.get('/inicio', pageController.showInicio);
router.get('/capitulo-1', pageController.showCapituloUm);
router.post('/capitulo-1', pageController.validateCapituloUm);
router.get('/capitulo-2', pageController.showCapituloDois);
router.post('/capitulo-2', pageController.validateCapituloDois);
router.get('/capitulo-3', pageController.showCapituloTres);

module.exports = router;

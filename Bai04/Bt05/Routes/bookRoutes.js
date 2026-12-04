
const express = require('express');
const router = express.Router();
const controller = require('../Controllers/bookController');

router.get('/', controller.list);
router.get('/new', controller.showAdd);
router.post('/', controller.add);

router.get('/:id', controller.detail);
router.get('/:id/edit', controller.showEdit);
router.post('/:id/edit', controller.update);
router.post('/:id/delete', controller.remove);

module.exports = router;

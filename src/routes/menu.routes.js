import express from 'express';
const router = express.Router();
import * as menuController from '../controllers/menu.controller.js';
import * as validate from '../middleware/validate.middleware.js';

// *============================================|| Menu Routes ||============================================* //
router.get('/', menuController.getAllMenus);
router.get('/:id', menuController.getMenuById);
router.post('/', validate.menuValidation, menuController.createMenu);
router.put('/:id', validate.menuValidation, menuController.updateMenu);
router.delete('/:id', menuController.deleteMenu);

export default router;
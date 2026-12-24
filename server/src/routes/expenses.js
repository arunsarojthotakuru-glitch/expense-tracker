import { Router } from 'express';
import * as controller from '../controllers/expenses.js';
import { validateId } from '../middleware/errors.js';

const router = Router();

router.param('id', validateId);
router.route('/').get(controller.list).post(controller.create);
router.route('/:id').patch(controller.update).delete(controller.remove);

export default router;

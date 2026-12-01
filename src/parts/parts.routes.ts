import { Router } from 'express';
import * as PartsController from './parts.controller';

const router = Router();

router.route('/api/parts').get(PartsController.readParts);
router.route('/api/parts/:partId').get(PartsController.readPartById);
router.route('/api/parts').post(PartsController.createPart);
router.route('/api/parts/:partId').put(PartsController.updatePart);
router.route('/api/parts/:partId').delete(PartsController.deletePart);

export default router;
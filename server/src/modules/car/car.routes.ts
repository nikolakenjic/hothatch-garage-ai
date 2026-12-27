import {Router} from 'express';
import rateLimit from 'express-rate-limit';
import {
    createCar,
    deleteCar,
    getCarById,
    getGarageSummary,
    getMyCars,
    updateCar,
} from './car.controller';
import {protect} from '../../middlewares/auth.middleware';
import {validate} from '../../middlewares/validate';
import {getUserId} from '../../utils/getUser';
import {deleteVehiclePhoto, getVehiclePhoto, putVehiclePhoto, readPhotoBody} from './car-photo.controller';
import {
    carIdParamsSchema,
    createCarSchema,
    getMyCarsQuerySchema,
    updateCarSchema,
} from './car.validation';

const router = Router();
const photoUploadLimiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: 20,
    keyGenerator: getUserId,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {message: 'Too many image uploads. Try again later.'},
});

router.post('/', protect, validate(createCarSchema), createCar);
router.get('/', protect, validate(getMyCarsQuerySchema, 'query'), getMyCars);
router.get('/summary', protect, getGarageSummary);
router.get('/:id/photo', protect, validate(carIdParamsSchema, 'params'), getVehiclePhoto);
router.put(
    '/:id/photo',
    protect,
    validate(carIdParamsSchema, 'params'),
    photoUploadLimiter,
    readPhotoBody,
    putVehiclePhoto,
);
router.delete('/:id/photo', protect, validate(carIdParamsSchema, 'params'), deleteVehiclePhoto);
router.get('/:id', protect, validate(carIdParamsSchema, 'params'), getCarById);

router.patch(
    '/:id',
    protect,
    validate(carIdParamsSchema, 'params'),
    validate(updateCarSchema),
    updateCar,
);
router.delete(
    '/:id',
    protect,
    validate(carIdParamsSchema, 'params'),
    deleteCar,
);

export default router;

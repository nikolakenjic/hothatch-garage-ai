import {Router} from 'express';
import {protect} from '../../middlewares/auth.middleware';
import rateLimit from 'express-rate-limit';
import {CHANGE_PASSWORD_RATE_LIMIT} from './user.constants';
import {getUserId} from '../../utils/getUser';
import {
    changePassword,
    deleteAccount,
    getPublicProfile,
    getUserStats,
    updatePrimaryCar,
    updateProfile,
    updateSettings,
} from './user.controller';
import {
    changePasswordSchema,
    publicProfileSchema,
    updatePrimaryCarSchema,
    updateProfileSchema,
    updateSettingsSchema,
} from './user.validation';
import {validate} from '../../middlewares/validate';
import {getPublicVehiclePhoto} from '../car/car-photo.controller';
import {carIdParamsSchema} from '../car/car.validation';

const router = Router();

const changePasswordLimiter = rateLimit({
    ...CHANGE_PASSWORD_RATE_LIMIT,
    keyGenerator: (req) => getUserId(req),
});

router.patch(
    '/me/profile',
    protect,
    validate(updateProfileSchema),
    updateProfile,
);

router.patch(
    '/me/password',
    protect,
    changePasswordLimiter,
    validate(changePasswordSchema),
    changePassword,
);

router.patch(
    '/me/settings',
    protect,
    validate(updateSettingsSchema),
    updateSettings,
);

router.patch(
    '/me/primary-car',
    protect,
    validate(updatePrimaryCarSchema),
    updatePrimaryCar,
);

router.delete('/me', protect, deleteAccount);

router.get('/me/stats', protect, getUserStats);

router.get(
    '/:username/cars/:id/photo',
    validate(publicProfileSchema.extend(carIdParamsSchema.shape), 'params'),
    getPublicVehiclePhoto,
);

router.get(
    '/:username',
    validate(publicProfileSchema, 'params'),
    getPublicProfile,
);

export default router;

import express, {type RequestHandler, type Response} from 'express';
import {BAD_REQUEST, NO_CONTENT, OK, UNSUPPORTED_MEDIA_TYPE} from '../../constants/http';
import {AppError} from '../../utils/AppError';
import {catchAsync} from '../../utils/catchAsync';
import {getUserId} from '../../utils/getUser';
import {
    getOwnedCarPhoto,
    getPublicCarPhoto,
    PHOTO_UPLOAD_LIMIT,
    photoFormats,
    removeCarPhoto,
    saveCarPhoto,
} from './car-photo.service';

function getPhotoFormat(contentType: string | undefined) {
    const mimeType = contentType?.split(';', 1)[0].trim().toLowerCase();
    if (mimeType && Object.hasOwn(photoFormats, mimeType)) {
        return photoFormats[mimeType as keyof typeof photoFormats];
    }
    throw new AppError('Use a JPEG, PNG or WebP image', UNSUPPORTED_MEDIA_TYPE);
}

const parsePhoto = express.raw({type: Object.keys(photoFormats), limit: PHOTO_UPLOAD_LIMIT, inflate: false});

export const readPhotoBody: RequestHandler = (req, res, next) => {
    getPhotoFormat(req.get('Content-Type'));
    const encoding = req.get('Content-Encoding')?.trim().toLowerCase();
    if (encoding && encoding !== 'identity') {
        throw new AppError('Send the image without HTTP compression', UNSUPPORTED_MEDIA_TYPE);
    }
    parsePhoto(req, res, next);
};

function sendPhoto(res: Response, photo: Buffer) {
    res.type('image/webp').send(photo);
}

export const getVehiclePhoto = catchAsync(async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    const photo = await getOwnedCarPhoto(
        req.params.id as string,
        getUserId(req),
        req.query.size === 'thumbnail',
    );
    sendPhoto(res, photo);
});

export const getPublicVehiclePhoto = catchAsync(async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    const photo = await getPublicCarPhoto(
        req.params.id as string,
        req.params.username as string,
        req.query.size === 'thumbnail',
    );
    sendPhoto(res, photo);
});

export const putVehiclePhoto = catchAsync(async (req, res) => {
    if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
        throw new AppError('Image body is required', BAD_REQUEST);
    }

    const format = getPhotoFormat(req.get('Content-Type'));
    const photo = await saveCarPhoto(req.params.id as string, getUserId(req), req.body, format);
    res.status(OK).json({photo});
});

export const deleteVehiclePhoto = catchAsync(async (req, res) => {
    await removeCarPhoto(req.params.id as string, getUserId(req));
    res.status(NO_CONTENT).end();
});

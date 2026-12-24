import mongoose from 'mongoose';
import sharp from 'sharp';
import {BAD_REQUEST, NOT_FOUND} from '../../constants/http';
import {AppError} from '../../utils/AppError';
import {User} from '../auth/user.model';
import {CarPhoto} from './car-photo.model';
import {Car} from './car.model';

export const PHOTO_UPLOAD_LIMIT = 4_000_000;

export const photoFormats = {
    'image/jpeg': 'jpeg',
    'image/png': 'png',
    'image/webp': 'webp',
} as const;

type PhotoFormat = (typeof photoFormats)[keyof typeof photoFormats];

const jpegHeader = Buffer.from([0xff, 0xd8, 0xff]);
const pngHeader = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function matchesPhotoFormat(data: Buffer, format: PhotoFormat) {
    switch (format) {
        case 'jpeg':
            return data.subarray(0, jpegHeader.length).equals(jpegHeader);
        case 'png':
            return data.subarray(0, pngHeader.length).equals(pngHeader);
        case 'webp':
            return data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP';
    }
}

async function optimizePhoto(data: Buffer, format: PhotoFormat) {
    if (!matchesPhotoFormat(data, format)) {
        throw new AppError('Image content does not match its declared format', BAD_REQUEST);
    }
    const image = sharp(data, {limitInputPixels: 24_000_000, failOn: 'warning'});
    const metadata = await image.metadata().catch(() => {
        throw new AppError('Invalid image or image dimensions exceed the limit', BAD_REQUEST);
    });
    if (metadata.format !== format || (metadata.pages ?? 1) > 1) {
        throw new AppError('Upload a static image matching its declared format', BAD_REQUEST);
    }

    return image
        .autoOrient()
        .resize({width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true})
        .webp({quality: 82})
        .toBuffer({resolveWithObject: true})
        .catch(() => {
            throw new AppError('The image could not be processed', BAD_REQUEST);
        });
}

export async function getOwnedCarPhoto(carId: string, userId: string | mongoose.Types.ObjectId) {
    const car = await Car.exists({_id: carId, user: userId, photo: {$exists: true}});
    if (!car) throw new AppError('Vehicle photo not found', NOT_FOUND);

    const photo = await CarPhoto.findById(car._id);
    if (!photo) throw new AppError('Vehicle photo not found', NOT_FOUND);

    return photo.data;
}

export async function getPublicCarPhoto(carId: string, username: string) {
    const user = await User.exists({
        username: username.toLowerCase(),
        'privacy.publicProfile': true,
        'privacy.publicGarage': true,
    });
    if (!user) throw new AppError('Vehicle photo not found', NOT_FOUND);

    return getOwnedCarPhoto(carId, user._id);
}

export async function saveCarPhoto(carId: string, userId: string, body: Buffer, format: PhotoFormat) {
    // Check before decoding, then check again as part of the write.
    if (!(await Car.exists({_id: carId, user: userId}))) {
        throw new AppError('Vehicle not found', NOT_FOUND);
    }
    const {data, info} = await optimizePhoto(body, format);
    const photo = {width: info.width, height: info.height, updatedAt: new Date()};

    await mongoose.connection.transaction(async (session) => {
        const car = await Car.findOneAndUpdate(
            {_id: carId, user: userId},
            {$set: {photo}},
            {session},
        ).select('_id');
        if (!car) throw new AppError('Vehicle not found', NOT_FOUND);

        await CarPhoto.updateOne({_id: car._id}, {$set: {data}}, {session, upsert: true});
    });
    return photo;
}

export async function removeCarPhoto(carId: string, userId: string) {
    await mongoose.connection.transaction(async (session) => {
        const car = await Car.findOneAndUpdate(
            {_id: carId, user: userId},
            {$unset: {photo: 1}},
            {session},
        ).select('_id');
        if (!car) throw new AppError('Vehicle not found', NOT_FOUND);

        await CarPhoto.deleteOne({_id: car._id}, {session});
    });
}

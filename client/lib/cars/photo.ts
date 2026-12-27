import type {Car, CarPhotoMetadata} from '@/types/car';

export const photoTypes = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const maxPhotoBytes = 4_000_000;

type PhotoSize = 'full' | 'thumbnail';

function photoUrl(path: string, photo: CarPhotoMetadata, size: PhotoSize) {
    // A replacement changes the source even when the component stays mounted.
    const params = new URLSearchParams({v: photo.updatedAt});
    if (size === 'thumbnail') params.set('size', size);
    return `/api/backend${path}?${params}`;
}

export function vehiclePhotoPath(carId: string) {
    return `/cars/${encodeURIComponent(carId)}/photo`;
}

export function ownedVehiclePhotoUrl(car?: Pick<Car, '_id' | 'photo'>, size: PhotoSize = 'full') {
    return car?.photo ? photoUrl(vehiclePhotoPath(car._id), car.photo, size) : undefined;
}

export function publicVehiclePhotoUrl(
    username: string,
    carId: string,
    photo?: CarPhotoMetadata,
    size: PhotoSize = 'full',
) {
    return photo
        ? photoUrl(`/users/${encodeURIComponent(username)}${vehiclePhotoPath(carId)}`, photo, size)
        : undefined;
}

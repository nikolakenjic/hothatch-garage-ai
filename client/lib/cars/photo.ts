import type {Car, CarPhotoMetadata} from '@/types/car';

export const photoTypes = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const maxPhotoBytes = 4_000_000;

function photoUrl(path: string, photo: CarPhotoMetadata) {
    // A replacement changes the source even when the component stays mounted.
    const params = new URLSearchParams({v: photo.updatedAt});
    return `/api/backend${path}?${params}`;
}

export function vehiclePhotoPath(carId: string) {
    return `/cars/${encodeURIComponent(carId)}/photo`;
}

export function ownedVehiclePhotoUrl(car?: Pick<Car, '_id' | 'photo'>) {
    return car?.photo ? photoUrl(vehiclePhotoPath(car._id), car.photo) : undefined;
}

export function publicVehiclePhotoUrl(username: string, carId: string, photo?: CarPhotoMetadata) {
    return photo
        ? photoUrl(`/users/${encodeURIComponent(username)}${vehiclePhotoPath(carId)}`, photo)
        : undefined;
}

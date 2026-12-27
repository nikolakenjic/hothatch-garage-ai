import mongoose, {Schema} from 'mongoose';

interface ICarPhoto {
    _id: mongoose.Types.ObjectId;
    data: Buffer;
    thumbnail?: Buffer;
}

const carPhotoSchema = new Schema<ICarPhoto>({
    _id: {type: Schema.Types.ObjectId, ref: 'Car', required: true},
    data: {type: Buffer, required: true},
    thumbnail: Buffer,
});

// The vehicle ID is the unique key for its one photo.
export const CarPhoto = mongoose.model<ICarPhoto>('CarPhoto', carPhotoSchema);

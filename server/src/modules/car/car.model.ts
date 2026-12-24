import mongoose, {Schema} from 'mongoose';

export type FuelType = 'petrol' | 'diesel' | 'hybrid' | 'electric';
export type Transmission = 'manual' | 'automatic';
export type Drivetrain = 'fwd' | 'rwd' | 'awd';

export interface CarPhotoMetadata {
    width: number;
    height: number;
    updatedAt: Date;
}

export interface ICar {
    user: mongoose.Types.ObjectId;
    brand: string;
    model: string;
    year: number;
    nickname?: string;
    fuelType?: FuelType;
    horsepower?: number;
    torque?: number;
    transmission?: Transmission;
    drivetrain?: Drivetrain;
    photo?: CarPhotoMetadata;
    createdAt: Date;
    updatedAt: Date;
}

const carPhotoMetadataSchema = new Schema<CarPhotoMetadata>(
    {
        width: {type: Number, required: true},
        height: {type: Number, required: true},
        updatedAt: {type: Date, required: true},
    },
    {_id: false},
);

const carSchema = new Schema<ICar>(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        brand: {
            type: String,
            required: true,
            trim: true,
        },
        model: {
            type: String,
            required: true,
            trim: true,
        },
        year: {
            type: Number,
            required: true,
        },
        nickname: {
            type: String,
            trim: true,
            maxlength: 50,
        },
        fuelType: {
            type: String,
            enum: ['petrol', 'diesel', 'hybrid', 'electric'],
        },
        horsepower: {
            type: Number,
            min: 1,
            max: 2000,
        },
        torque: {
            type: Number,
            min: 1,
            max: 3000,
        },
        transmission: {
            type: String,
            enum: ['manual', 'automatic'],
        },
        drivetrain: {
            type: String,
            enum: ['fwd', 'rwd', 'awd'],
        },
        photo: carPhotoMetadataSchema,
    },
    {
        timestamps: true,
    },
);

export const Car = mongoose.model<ICar>('Car', carSchema);

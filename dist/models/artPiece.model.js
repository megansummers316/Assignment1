import mongoose, { Schema } from "mongoose";
const artistInfosSchema = new Schema({
    name: {
        type: String,
        trim: true,
        required: true
    },
    dob: {
        type: Date,
        required: true
    },
    dod: {
        type: Date,
        default: null
    }
});
const artPiecesSchema = new Schema({
    category: {
        type: String,
        trim: true,
        required: true,
        enum: ['Painting', 'Sculpture', 'Pottery', 'Craft']
    },
    title: {
        type: String,
        trim: true,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    artist: {
        type: String,
        trim: true,
        required: true
    },
    artistInfos: {
        type: [artistInfosSchema],
        default: []
    }
});
const ArtPieces = mongoose.model('ArtPieces', artPiecesSchema);
export default ArtPieces;

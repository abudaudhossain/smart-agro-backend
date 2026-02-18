import mongoose from "mongoose";

const field = {
    name: {
        type: String,
        default: null,
    },
    description: {
        type: String,
        default: null,
    },
    status: {
        type: Boolean,
        default: true,
    },
    existence: {
        type: Boolean,
        default: true,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
};

const appCropSchema = mongoose.Schema(field, { timestamps: true });

const Crop = mongoose.model("Crop", appCropSchema);

export default Crop;

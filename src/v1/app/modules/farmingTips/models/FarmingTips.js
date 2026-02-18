const fields = {
    title: {
        type: String,
        default: null
    },
    description: {
        type: String,
        default: null
    },
    image: {
        type: String,
        default: null
    },
    video: {
        type: String,
        default: null
    },

    crop:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Crop",    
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
}

const farmingTipsSchema = new mongoose.Schema(fields, { timestamps: true })

const FarmingTips = mongoose.model('FarmingTips', farmingTipsSchema)
import response from "../../../utils/native.js";
import { farmingTipsDB } from "../service/farmingTipsDB.js";


const farmingTipsControllers = {
    createHandler: async (req, res, next) => {
        try {
            const setUserId = req.nativeRequest.setUserId;
            const tips = await farmingTipsDB.create({ ...req.body, createdBy: setUserId });

            response(
                {
                    success: true,
                    message: "Data loaded Successful",
                    data: tips,
                    status: 200,
                },
                req,
                res
            );
        } catch (error) {
            next(error);
        }
    },
    listHandler: async (req, res, next) => {
        try {
            const { page, limit } = req.query;
            const tips = await farmingTipsDB.finds({ status: true }, {}, (page - 1) * limit, limit, { createdAt: -1 });
            response(
                {
                    success: true,
                    message: "Data loaded Successful",
                    data: tips,
                    status: 200,
                },
                req,
                res
            );
        } catch (error) {
            next(error);
        }
    },
    detailsHandler: async (req, res, next) => {
        try {
            const tips = await farmingTipsDB.details({ _id: req.params.id });

            response(
                {
                    success: true,
                    message: "Data loaded Successful",
                    data: tips,
                    status: 200,
                },
                req,
                res
            );
        } catch (error) {
            next(error);
        }
    },
    updateHandler: async (req, res, next) => {
        try {
            const tips = await farmingTipsDB.update({ _id: req.params.id }, req.body);
            response(
                {
                    success: true,
                    message: "Data updated Successful",
                    data: tips ,
                    status: 200,
                },
                req,
                res
            );
        } catch (error) {
            next(error);
        }
    },
    deleteHandler: async (req, res, next) => {
        try {
            const tips = await farmingTipsDB.deleteOne({ _id: req.params.id });
            response(
                {
                    success: true,
                    message: "Data deleted Successful",
                    data: tips,
                    status: 200,
                },
                req,
                res
            );
        } catch (error) {
            next(error);
        }
    },

};

export default farmingTipsControllers;

import response from "../../../utils/native.js";
import { cropDB } from "../../services/db/cropDB.js";

const cropControllers = {
    createHandler: async (req, res, next) => {
        try {
            const setUserId = req.nativeRequest.setUserId;
            const crop = await cropDB.create({ ...req.body, createdBy: setUserId });

            response(
                {
                    success: true,
                    message: "Data loaded Successful",
                    data: crop,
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
            const crops = await cropDB.finds({ status: true }, {}, (page - 1) * limit, limit, { createdAt: -1 });
            response(
                {
                    success: true,
                    message: "Data loaded Successful",
                    data: crops,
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
            const crop = await cropDB.details({ _id: req.params.id });

            response(
                {
                    success: true,
                    message: "Data loaded Successful",
                    data: crop,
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
            const crop = await cropDB.update({ _id: req.params.id }, req.body);
            response(
                {
                    success: true,
                    message: "Data updated Successful",
                    data: crop,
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
            const crop = await cropDB.deleteOne({ _id: req.params.id });
            response(
                {
                    success: true,
                    message: "Data deleted Successful",
                    data: crop,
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

export default cropControllers;

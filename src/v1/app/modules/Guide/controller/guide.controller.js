import response from "../../../utils/native.js";
import { guidDB } from "../service/guideDB.js";


const guideControllers = {
    createHandler: async (req, res, next) => {
        try {
            const setUserId = req.nativeRequest.setUserId;
            const guide = await guidDB.create({ ...req.body, createdBy: setUserId });

            response(
                {
                    success: true,
                    message: "Data loaded Successful",
                    data: guide,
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
            const guides = await guidDB.finds({ status: true }, {}, (page - 1) * limit, limit, { createdAt: -1 });
            response(
                {
                    success: true,
                    message: "Data loaded Successful",
                    data: guides,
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
            const guide = await guidDB.details({ _id: req.params.id });

            response(
                {
                    success: true,
                    message: "Data loaded Successful",
                    data: guide,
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
            const guide = await guidDB.update({ _id: req.params.id }, req.body);
            response(
                {
                    success: true,
                    message: "Data updated Successful",
                    data: guide ,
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
            const guide = await guidDB.deleteOne({ _id: req.params.id });
            response(
                {
                    success: true,
                    message: "Data deleted Successful",
                    data: guide,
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

export default guideControllers;

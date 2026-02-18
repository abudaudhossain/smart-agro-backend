import express from 'express'
import guideControllers from './controller/farmingTips.controller.js'

const guideRouter = express.Router()

guideRouter.post('/', guideControllers.createHandler)
guideRouter.get('/', guideControllers.listHandler)
guideRouter.get('/:id', guideControllers.detailsHandler)
guideRouter.put('/:id', guideControllers.updateHandler)
guideRouter.delete('/:id', guideControllers.deleteHandler)

export default guideRouter
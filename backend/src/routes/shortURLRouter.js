import { Router } from "express";
import {createShortUrl, deleteShortURLController, redirectToOriginalUrl, updateShortURLController } from '../controllers/shortUrlController.js'
import { authMiddleware } from "../middlewares/authMiddleware.js";
const shortURLRouter = Router();

shortURLRouter.post("/",authMiddleware, createShortUrl)
shortURLRouter.get("/:shortCode", redirectToOriginalUrl);
// shortURLRouter
// .route("/")
// .post(isLoggedIn, )
shortURLRouter.patch("/:shortURL", updateShortURLController);
shortURLRouter.delete("/:shortURL", deleteShortURLController);

export default shortURLRouter;

import express from "express";
import {
  getChannelsSettings,
  putChannelSettings,
} from "../controllers/channels/channelController.js";
import { patchChangePassword } from "../controllers/settings/patchChangePassword.js";
import { verifyToken } from "../middlewares/validation.js";

const router = express.Router();

router.get("/channel", verifyToken, getChannelsSettings);
router.put("/channel", verifyToken, putChannelSettings);
router.patch("/password", verifyToken, patchChangePassword);

export default router;

const express = require("express")
const router = express.Router();
const animeController = require("../controllers/animeController");
const authMiddleware = require("../middleware/auth");

router.post("/",authMiddleware,animeController.addAnime);
router.get("/", authMiddleware, animeController.getUserAnime);
router.put("/:id", authMiddleware, animeController.updateAnime);
router.delete("/:id", authMiddleware, animeController.deleteAnime);

module.exports = router;
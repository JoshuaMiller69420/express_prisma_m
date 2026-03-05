const express = require('express');
//this wont be our main app. It will be used for routes. SO we need a router
const router = express.Router();
//import our gameConttroller
const gameConttroller = require("../controllers/gameController")

router.get("/", gameConttroller.getAllGames); //pass the request to our controller
router.get("/:id", gameController.getGameById);

module.exports = router;
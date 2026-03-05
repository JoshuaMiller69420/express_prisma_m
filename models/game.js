//this file will be a module responsible for interacting wiht our games table
const prisma = require("../config/db"); //pull in hte prisma client

async function getAllGames(start =0, limit=50, where={}){
    //have prisma query our games table
    const games = await prisma.games.finMany(
        {
            where,
            skip: start,
            take: Math.min(limit, 200)
        }
    )
    return games;
}

async function getGameById(req, res) {
    try {
        const id = parseInt(req.params.id);
        const game = await Game.getGameById(id);
        res.status(200).json(game);
    } catch (err) {
        res.status(500).json({
            error: "Failed to fetch game by id",
            msg: err.message,
        });
    }
}

module.exports = {getAllGames, getGameById};
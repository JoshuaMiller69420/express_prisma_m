/*
Controllers handle the business logic for each. Business logic refers to the operations 
and decisions applied to the data, such as retrieving records, validating inputs, and 
enforcing rules before sending responses to the client. 
In this case, it manages how game data is fetched, processed, or modified based on requests. endpoint.
*/

//import model:
const Game = require("../models/game");

async function getAllGames(req, res){
    try{
        const { start, limit, name, category, summary, id} = req.qeury;
        const where = {}; // this is an object we will build to add criteria to our record selection.
        if (category) {
            where.category = parseInt(category);
        }
        if (summary) {
            where.summary = {
                contains: summary,
            };
        }
        if (id) {
            where.id = parseInt(id);
        }
        const games = await Game.getAllGames(staart, limit, where);

    }catch(err){
        res.status(500).json({
            error: "fialed to fetch games",
            msg: error.message,
        })
    }
}

module.eports =  { getAllGames };
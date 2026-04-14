const Konyvek = require("../model/books")


exports.getAll = async (req, res) =>{
    try{
        const adatok = await Konyvek.getAll()
        return res.status(200).json(adatok)
    }
    catch(err){
        return res.status(500).json({message: "Server Error"})
    }
}
exports.getById = async (req, res) =>{
    try{
        const id = req.params.id
        const adatok = await Konyvek.getById(id)
        if (!adatok) return res.status(404).json({message: "Nem található azonosító!"})
        return res.status(200).json(adatok)
    }
    catch(err){
        return res.status(500).json({message: "Server Error"})
    }
}

exports.create = async (req, res) =>{
    try{
        const adatok = req.body
        if (!adatok.title || !adatok.author || !adatok.published_year) return res.status(400).json({message: "Minden mező kitöltése kötelező!"})
        if (adatok.title.length < 2 || adatok.published_year < 1) return res.status(400).json({message: "Hibás adat"})
        await Konyvek.create(adatok)
        return res.status(201).json({message: "Termék sikeresen létrejött!"})
    }
    catch(err){
        return res.status(500).json({message: "Server Error"})
    }
}

exports.update = async (req, res) =>{
    try{
        const id = req.params.id
        const adatok = req.body
        if (adatok.title.length < 2 || adatok.published_year < 1 || adatok.author.length == 0) return res.status(400).json({message: "Hibás adat"}) 
        const results =await Konyvek.update(id,adatok)
        if (!results) return res.status(404).json({message: "Nem található azonosító!"})
        return res.status(200).json()
    }
        catch(err){
        return res.status(500).json({message: "Server Error"})
    }
}

exports.delete = async (req,res) =>{
    try{
        const id = req.params.id
        const results = await Konyvek.delete(id)
        if (!results) return res.status(404).json({message: "Nem található ilyen adat"})
        return res.status(204).json()
    }
    catch(err){
        return res.status(500).json({message: "Server Error"})
    }
}
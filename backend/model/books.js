const db = require("../config/db")

class Konyvek{


    static  async getAll(){
        try{
            const [rows] = await db.query("SELECT * FROM books")
            return rows
        }
        catch(err){
            console.error(err)
            throw err
        }
    }

    static async getById(id){
        try{
            const [rows] = await db.query ("SELECT * FROM books WHERE id like ?", [id])
            return rows[0]
        }
        catch(err)
        {
            console.error(err)
            throw err
        }
    }

    static async create(adatok){
        try{
            const [rows] = await db.query ("INSERT INTO books (title, author, published_year) VALUES (?,?,?)", [adatok.title, adatok.author, adatok.published_year])
            return rows.affectedRows
        }
        catch(err){
            console.error(err)
            throw err
        }
    }

    static async update (id, adatok){
        try{
            const [rows] = await db.query("UPDATE books SET title = ?, author = ?, published_year = ? WHERE id LIKE ? ", [adatok.title, adatok.author, adatok.published_year, id])
            return rows.affectedRows
        }
        catch(err){
            console.error(err)
            throw err
        }
    }

    static async delete (id){
        try{
            const [rows] = await db.query("DELETE FROM books WHERE id LIKE ?", [id])
            return rows.affectedRows
        }
        catch(err){
            console.error(err)
            throw err
        }
    }
}

module.exports = Konyvek
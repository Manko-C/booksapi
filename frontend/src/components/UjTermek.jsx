import { useState, useEffect } from "react";

export default function UjAdat(){
    const [title, setTitle] = useState("")
    const [author, setAuthor] = useState("")
    const [published_year, setPublished_year] = useState("")


    return(
        <>
        <h1>Új adat felvétele</h1>
        <input type="text" value={title} placeholder="Cím" onChange={(e) => setTitle(e.target.values)}></input>
        </>
    )


}
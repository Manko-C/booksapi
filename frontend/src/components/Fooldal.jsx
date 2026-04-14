import { useState, useEffect } from "react";
import httpCommon from "../../http-common";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from "react-router-dom";
export default function Fooldal(){
const [adatok, setAdatok] = useState([])
const navigate = useNavigate()
useEffect(() =>{
    const fetchData = async () =>{
        try{
            const result = await httpCommon.get("/api/books")
            setAdatok(result.data)
        }
        catch(err){
            console.log(err)
        }
    }
    
    fetchData()
},[])
const deleteData = async (id) =>{
        try{
            await httpCommon.delete(`/api/books/${id}`)
            setAdatok(adatok.filter(konyv => konyv.id !== id))
        }
        catch(err){
            console.log(err)
        }
    }


    return(
        <>
        <h1>Könyveink</h1>
        {adatok.map((b, index) =>(
            <Card key={index}>
            <Card.Header>{b.title}</Card.Header>
            <Card.Body>
                <Card.Title>{b.author}</Card.Title>
                <Card.Text>
                {b.published_year}
                </Card.Text>
                <Button variant="primary" style={{marginRight:"5px"}} onClick={() => {navigate(`/${b.id}`) }}>Részletek</Button>
                <Button variant="primary" onClick={() => deleteData(b.id)}>Törlés</Button>
            </Card.Body>
            </Card>
        ))}
        </>
    )
}
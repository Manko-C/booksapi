import { useState, useEffect } from "react";
import httpCommon from "../../http-common";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
export default function Fooldal(){
const [adatok, setAdatok] = useState([])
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
    return(
        <>
        <button>Törlés</button>
        {adatok.map((b, index) =>(
            <Card key={index}>
            <Card.Header>{b.title}</Card.Header>
            <Card.Body>
                <Card.Title>{b.author}</Card.Title>
                <Card.Text>
                {b.published_year}
                </Card.Text>
                <Button variant="primary">Törlés</Button>
            </Card.Body>
            </Card>
        ))}
        </>
    )
}
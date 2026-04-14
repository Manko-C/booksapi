import { useState, useEffect } from "react";
import httpCommon from "../../http-common";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useParams } from "react-router-dom";
export default function Termek(){
const [adatok, setAdatok] = useState([])
const {id} = useParams()
useEffect(() =>{
    const fetchData = async () =>{
        try{
            const result = await httpCommon.get(`/api/books/${id}`)
            setAdatok(result.data)
        }
        catch(err){
            console.log(err)
        }
    }
    
    fetchData()
},[id])
    return(
        <>
            <Card>
            <Card.Header>{adatok.title}</Card.Header>
            <Card.Body>
                <Card.Title>{adatok.author}</Card.Title>
                <Card.Text>
                {adatok.published_year}<br/>{adatok.created_at}
                </Card.Text>
            </Card.Body>
            </Card>
        </>
    )
}
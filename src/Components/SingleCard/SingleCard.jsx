import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function SingleCard({id , name , price , image}) {


      const [items, setitems] = useState(() => {
            const stored = localStorage.getItem('items');
            return stored ? JSON.parse(stored) : [];
        })

     const handleDelete = (IdforDelete) => {
        const AfterDelete = items.filter(item => item.id !== IdforDelete)
        setitems(AfterDelete);
        localStorage.setItem('items' , JSON.stringify(AfterDelete));
        window.location.reload();
    } 

    return (
        <div style={{ borderRadius: "10px", margin: "40px", boxShadow: "0px 0px 10px 1px gray", padding: "15px" }}>
            <p>{name}</p>
            <p style={{ margin: "10px 0" }}>{price}</p>

            <img src={image} alt={name} style={{ width: "150px" }} />

            <Link to={`/Edit/${id}`}>Edit</Link>
            <button onClick={() => handleDelete(id)}>Delete</button>
        </div>
    )
}

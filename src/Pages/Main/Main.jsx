import { useEffect, useState } from 'react'
import Hero from '../../Components/Hero/Hero'
import Navbar from '../../Components/Navbar/Navbar'
import { Link } from 'react-router-dom';
import SingleCard from '../../Components/SingleCard/SingleCard';

export default function Main() {

    const [items, setitems] = useState(() => {
        const stored = localStorage.getItem('items');
        return stored ? JSON.parse(stored) : [];
    })

    return (
        <>
            <Navbar />
            <Hero title={"Wlecome To Main Page"} />

            <div style={{display:"flex", justifyContent:"space-evenly"}}>
                {
                    items.length === 0 ? 
                    <p>there is no Date</p> : 
                    items.map(item => (
                       <SingleCard key={item.id} id={item.id} name={item.name} price={item.price} image={item.image} />
                    ))
                }
            </div>

        </>
    )
}

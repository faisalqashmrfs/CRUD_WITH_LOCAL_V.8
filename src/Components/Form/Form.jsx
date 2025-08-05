import { useEffect, useState } from 'react'
import './Form.css'
import { useNavigate } from 'react-router-dom'

export default function Form() {

    const navegate = useNavigate()
    const [name , setname] = useState('')
    const [price , setprice] = useState('')
    const [image , setimage] = useState('')
    const [items , setitems] = useState(() => {
        const stored = localStorage.getItem('items');
        return stored ? JSON.parse(stored) : [] ;
    })

    const handleImage = (e) => {

        const file = e.target.files[0];

        const reader = new FileReader();
        reader.onloadend = () => setimage(reader.result);
        reader.readAsDataURL(file);

    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const newitem = {
            id : Date.now(),
            name,
            price,
            image,
        }
        setitems((items) => [...items , newitem])

        navegate("/")
    }

    useEffect(() => {
        localStorage.setItem('items' , JSON.stringify(items))
    } , [items])

  return (

    <form className='FQ-form-for-crate' onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input type="text" name='' id='name' onChange={(e) => setname(e.target.value)}/>

        <label htmlFor="price">price</label>
        <input type="number" id='price' onChange={(e) => setprice(e.target.value)}/>

        <label htmlFor="image">Image</label>
        <input type="file" id='image' onChange={(e) => handleImage(e)}/>

        <img src={image} alt={name} />

        <input type="submit" />

    </form>
  )
}

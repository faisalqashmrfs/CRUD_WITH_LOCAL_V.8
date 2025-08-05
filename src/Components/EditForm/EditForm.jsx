import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function EditForm() {

    const {id} = useParams();
    const [name , setname] = useState('')
    const [price , setprice] = useState('')
    const [image , setimage] = useState('')
    const [items , setitems] = useState(() => {
        const stored = localStorage.getItem('items');
        return stored ? JSON.parse(stored) : [] ;
    })

    useEffect(() => {
        const item = items.find((el) => el.id == Number(id))
        
        setname(item.name)
        setprice(item.price)
        setimage(item.image)
        
    } , [])

    const handleImage = (e) => {

        const file = e.target.files[0];

        const reader = new FileReader();
        reader.onloadend = () => setimage(reader.result);
        reader.readAsDataURL(file);

    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const Updated = items.map(item => item.id === Number(id) ? { ...item , name , price , image} : item);
        setitems(Updated)
    }

    useEffect(() => {
        localStorage.setItem('items' , JSON.stringify(items))
    } , [items])

  return (

    <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input type="text" value={name} id='name' onChange={(e) => setname(e.target.value)}/>

        <label htmlFor="price">price</label>
        <input type="number" value={price} id='price' onChange={(e) => setprice(e.target.value)}/>

        <label htmlFor="image">Image</label>
        <input type="file" id='image' onChange={(e) => handleImage(e)}/>

        <img src={image} alt={name} />

        <input type="submit" />

    </form>
  )
}

import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Hero from '../../Components/Hero/Hero'
import Form from '../../Components/Form/Form'

export default function Create({ title }) {
  return (
    <>
      <Navbar />
      <Hero title={"Wlecome To Create Page"} />
      <Form />
    </>
  )
}

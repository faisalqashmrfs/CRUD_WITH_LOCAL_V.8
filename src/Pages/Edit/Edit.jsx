import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Hero from '../../Components/Hero/Hero'
import EditForm from '../../Components/EditForm/EditForm'

export default function Edit({title}) {
  return (
    <>
      <Navbar />
      <Hero title={"Wlecome To Edit Page"} />

      <EditForm />
    </>
  )
}

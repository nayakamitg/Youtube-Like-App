import React, { useState } from 'react'
import Header from '../common/Header'
import { Outlet } from 'react-router'
import "../../../App.css"
import Footer from '../common/Footer'

const Layout = () => {
  const [page,setPage]=useState("home")
  return (
    <>
    <Header/>
    <div className="container-fluid mainHomeContainer p-0">
    <Outlet/>

    </div>
    <Footer page={page} setPage={setPage}/>
    </>
  )
}

export default Layout

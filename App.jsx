import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import './App.css'
import UserForm from './comps/UserForm';
import FluidPic from './comps/Img';
import NavBar from './comps/NavBar'
import TableForm from './comps/TableForm';
import Btns from './comps/Btn';

function App() {
  return (
    <>
    <NavBar />
    <UserForm />
    <TableForm />
    <FluidPic />
    <Btns />
    </>
  )
}
export default App

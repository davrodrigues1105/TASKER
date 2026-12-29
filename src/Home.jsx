import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';



export default function Home() {
  const navigate = useNavigate();

  return (
    <>
    <title>TASKER</title>
    
    <div className='textoH'>
      <h1 className='h11'>BEM-VINDO AO TASKER</h1>
      <h2 className='cmc'>Seu gerenciador de tarefas!</h2>
      <h2 className='h2'>Comece já!</h2>
    </div>
      <button className='entrar' onClick={() => navigate("/Tarefas/")}>
        TASKER
      </button>
      
    
      </>
);}



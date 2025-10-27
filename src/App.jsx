import { useState } from 'react'
import './App.css'
import Button from '@mui/material/Button'
import Avatar from '@mui/material/Avatar'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Grid from '@mui/material/Grid'
import FormRegistro from './components/FormRegistro.jsx'
import Encuesta from './Encuesta.jsx'

const GATO_URL = '/img/gato.webp' // pon la imagen en public/img/gato.webp

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Typography variant="h3" sx={{ mt: 1 }}>Formulario</Typography>
    
    <Encuesta/>
      
    </>
  )
}

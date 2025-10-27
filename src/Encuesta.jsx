import { useState } from 'react'
import {
  Container, Paper, Box, Grid, Typography, TextField, Button,
  FormControl, FormLabel, RadioGroup, FormControlLabel, Radio,
  InputLabel, Select, MenuItem, FormHelperText, Checkbox,
  Divider, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions,
  Rating
} from '@mui/material'

export default function Encuesta() {
  const [form, setForm] = useState({
    nombre: '',
    apellidos: '',
    edad: '',
    genero: '',
    lenguaje: '',
    valoracion: 0,
    acepta: false,
  })

  const [dialogo, setDialogo] = useState(false)

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const cambiarRating = (_, value) => {
    setForm(prev => ({ ...prev, valoracion: value || 0 }))
  }
  

  // errores
  const errNombre    = form.nombre.trim()    === ''
  const errApellidos = form.apellidos.trim() === ''
  const errEdad      = form.edad === ''
  const errGenero    = form.genero === ''
  const errLenguaje  = form.lenguaje === ''

  const hayErrores = errNombre || errApellidos || errEdad || errGenero || errLenguaje
  const enviarDeshabilitado = hayErrores || !form.acepta

  const enviar = (e) => {
    e.preventDefault()
    if (enviarDeshabilitado) return
    console.log('Datos encuesta:', form)
    setDialogo(true)
  }

  const limpiar = () => {
    setForm({ nombre:'', apellidos:'', edad:'', genero:'', lenguaje:'', valoracion:0, acepta:false })
  }

  return (
    <Container maxWidth="md">
      <Paper elevation={2} style={{ padding: 16, marginTop: 24 }}>
        <Typography variant="h6" style={{ marginBottom: 12 }}>
          Encuesta rápida
        </Typography>

        <Box component="form" noValidate onSubmit={enviar}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <TextField
                name="nombre" label="Nombre" required fullWidth
                value={form.nombre} onChange={cambiar}
                error={errNombre} helperText={errNombre ? 'Obligatorio' : ' '}
              />
            </Grid>

            <Grid item xs={12} sm={4}>
              <TextField
                name="apellidos" label="Apellidos" required fullWidth
                value={form.apellidos} onChange={cambiar}
                error={errApellidos} helperText={errApellidos ? 'Obligatorio' : ' '}
              />
            </Grid>

            <Grid item xs={12} sm={4}>
              <TextField
                name="edad" label="Edad" required fullWidth type="number"
                value={form.edad} onChange={cambiar}
                error={errEdad} helperText={errEdad ? 'Obligatorio' : ' '}
                inputProps={{ min: 0 }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl required error={errGenero} fullWidth>
                <FormLabel>Género</FormLabel>
                <RadioGroup row name="genero" value={form.genero} onChange={cambiar}>
                  <FormControlLabel value="femenino" control={<Radio />} label="Femenino" />
                  <FormControlLabel value="masculino" control={<Radio />} label="Masculino" />
                  <FormControlLabel value="otro" control={<Radio />} label="Otro" />
                </RadioGroup>
                <FormHelperText>{errGenero ? 'Selecciona una opción' : ' '}</FormHelperText>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required error={errLenguaje}>
                <InputLabel id="lenguaje-label">Lenguaje de programación favorito</InputLabel>
                <Select
                  labelId="lenguaje-label" label="Lenguaje de programación favorito"
                  name="lenguaje" value={form.lenguaje} onChange={cambiar}
                >
                  <MenuItem value=""><em>— Selecciona —</em></MenuItem>
                  <MenuItem value="javascript">JavaScript</MenuItem>
                  <MenuItem value="python">Python</MenuItem>
                  <MenuItem value="java">Java</MenuItem>
                  <MenuItem value="csharp">C#</MenuItem>
                </Select>
                <FormHelperText>{errLenguaje ? 'Campo obligatorio' : ' '}</FormHelperText>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="body2" style={{ display:'block', marginBottom: 6 }}>
                Puntúa esta encuesta
              </Typography>
              <Rating name="valoracion" value={form.valoracion} onChange={cambiarRating} />
              <div style={{ marginTop: 8 }}>
                <FormControl required error={!form.acepta}>
                  <FormControlLabel
                    control={<Checkbox name="acepta" checked={form.acepta} onChange={cambiar} />}
                    label="He leído los términos y condiciones"
                  />
                  <FormHelperText>
                    {!form.acepta ? 'Debes aceptar los términos' : ' '}
                  </FormHelperText>
                </FormControl>
              </div>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Divider style={{ marginTop: 16 }} />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Button type="submit" variant="contained" fullWidth disabled={enviarDeshabilitado}>
                ENVIAR
              </Button>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Button type="button" variant="outlined" fullWidth onClick={limpiar} color="warning">
                LIMPIAR
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Container>
  )
}

import { Box } from '@mui/material'

interface informacionType {
  nombre: string
  label: string
  color: string
}
export const BloqueInformativo = ({
  nombre,
  label,
  color,
}: informacionType) => {
  return (
    <Box width="100%">
      <Box width={'100%'} bgcolor={color} p={1} fontWeight={600}>
        {nombre}
      </Box>
      <Box width={'100%'} pl={1}>
        {label}
      </Box>
    </Box>
  )
}

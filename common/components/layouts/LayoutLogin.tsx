import { Box } from '@mui/material'
import Head from 'next/head'
import { FC, PropsWithChildren } from 'react'

import Toolbar from '@mui/material/Toolbar'
import { NavbarLogin } from '../ui/navbars/NavbarLogin'
import { siteName } from '../../utils'

interface Props {
  title?: string
}

export const LayoutLogin: FC<PropsWithChildren<Props>> = ({
  title = siteName(),
  children,
}) => {
  return (
    <>
      {
        <Box sx={{ display: 'flex' }}>
          <Head>
            <title>{title}</title>
          </Head>
          
          <Box
            component="main"
            height="100vh"
            width="100%"
            sx={{ flexGrow: 1, p: 2 }}
          >
            <NavbarLogin />
            <Toolbar />
            {children}
          </Box>
        </Box>
      }
    </>
  )
}
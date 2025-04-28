import { NextPage } from 'next'
import { LayoutUser } from '../../common/components/layouts'
import { siteName } from '../../common/utils'

const Sector: NextPage = () => {
  return <LayoutUser title={`Variables - ${siteName()}`}></LayoutUser>
}
export default Sector

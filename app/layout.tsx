import './globals.css'
import {brand,url} from './site'
const title=brand+' | Corporate, airport and private cab service'
const description='Enquire about employee transportation, airport transfers, private cabs and outstation trips.'
export const metadata={metadataBase:new URL(url),title,description,openGraph:{title,description,url,images:['/cab.webp']}}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}

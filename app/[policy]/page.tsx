import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Header,Footer,policies} from '../components';
export function generateStaticParams(){return Object.keys(policies).map(policy=>({policy}))}
export async function generateMetadata({params}:{params:Promise<{policy:string}>}){const {policy}=await params;return {title:`${policies[policy as keyof typeof policies] || 'Page'} | Greg Owens Comedy`}}
export default async function Policy({params}:{params:Promise<{policy:string}>}){const {policy}=await params;const title=policies[policy as keyof typeof policies];if(!title)notFound();return <><Header/><main id="main" className="policy"><span className="eyebrow">Policy review page</span><h1>{title}</h1><p>This page is reserved for the approved {title.toLowerCase()} for Greg Owens Comedy.</p><p>Final policy copy has not been supplied. This is a styled test page for review, not a published legal policy.</p><Link className="button" href="/">Back to Home</Link></main><Footer/></>}

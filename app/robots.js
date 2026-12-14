import {preview} from './visibility'
import {url} from './seo'
export const dynamic='force-static'
export default function robots(){return {rules:{userAgent:'*',allow:'/'},sitemap:preview?undefined:url('/sitemap.xml')}}

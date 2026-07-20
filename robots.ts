import type {MetadataRoute} from 'next';export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:'/'},sitemap:'https://pizza-time-montmorency.vercel.app/sitemap.xml'}}

/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  // more env variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// Allow importing CSS files
declare module '*.css' {
  const content: string
  export default content
}

declare module 'leaflet/dist/leaflet.css'
declare module 'leaflet/dist/images/marker-icon.png'
declare module 'leaflet/dist/images/marker-shadow.png'

const ASSET_URL = import.meta.env.VITE_ASSET_URL ?? '/api/assets'

export const assetUrl = (path: string) => `${ASSET_URL}/${path}`

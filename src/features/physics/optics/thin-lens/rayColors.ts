import type { Ray } from '@/features/physics/optics/thin-lens/lensOptics'

export const RAY_COLORS: Record<Ray['key'], string> = {
  parallel: '#f5c451',
  center: '#8cc7f2',
  focal: '#f29bb8',
}

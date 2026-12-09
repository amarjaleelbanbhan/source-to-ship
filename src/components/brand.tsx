export function BrandMark({ size = 32 }: { size?: number }) {
  return <svg className="brand-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <path fill="currentColor" d="M3 5h26v5H15l-5 5H3zm26 7v8L17 29H3v-5h12l8-6H12l5-6z"/>
  </svg>
}

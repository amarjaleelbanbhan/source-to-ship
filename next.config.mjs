import createMDX from '@next/mdx'
const withMDX = createMDX({})
export default withMDX({
  pageExtensions: ['tsx', 'ts', 'mdx'],
  poweredByHeader: false,
  trailingSlash: true,
  output: 'export',
})

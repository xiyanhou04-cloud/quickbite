import { cp, mkdir, access } from 'node:fs/promises'

const backendResources = new URL('../../OnlineOrder/src/main/resources/', import.meta.url)
const destination = new URL('public/', backendResources)

// Check the sibling project before writing any generated files.
await access(new URL('application.yaml', backendResources))
await mkdir(destination, { recursive: true })
await cp(new URL('../dist/', import.meta.url), destination, { recursive: true })
console.log('Frontend copied to OnlineOrder/src/main/resources/public')

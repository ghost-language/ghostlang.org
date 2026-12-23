import { DocPage, findDoc } from '@/components/doc-page'

export const metadata = { title: 'Getting started' }

export default function DocIndex() {
  return <DocPage page={findDoc('index')} />
}

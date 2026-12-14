import { marked } from 'marked'
import readme from '../../../README.md?raw'
const html = (marked.parse(readme, { async: false }) as string)
  .replace(/<(\/?)h([1-5])/g, (_, slash, n) => `<${slash}h${Number(n) + 1}`)

export default function Home() {
    return (
        <div className="">
            <div className="bg-gray-900 rounded p-4">
                <span className="text-sm opacity-50 mb-4"><a href="https://github.com/caiocarvalho14/learning-react" target='_blank' className='text-blue-200'>caiocarvalho14 / learning-react</a>{` / README.md`}</span>
                <div className="wrap readme" dangerouslySetInnerHTML={{ __html: html }} />
            </div>
        </div>
    )
}
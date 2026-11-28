import { CodeBlock } from '@/components/ui/code-block'

const windows = `irm https://raw.githubusercontent.com/kartikm7/kratos/refs/heads/main/scripts/install/install.ps1 | iex`
const unix = `curl -sS https://raw.githubusercontent.com/kartikm7/kratos/refs/heads/main/scripts/install/install.sh | bash`

const CodeBlockMultipleTabs = () => {
  return (
    <CodeBlock
      className='w-full min-w-0 max-w-4xl rounded-none text-left self-center bg-background'
      files={[
        { filename: 'windows', code: windows, language: 'bash' },
        { filename: 'mac/linux', code: unix, language: 'bash' }
      ]}
    />
  )
}

export default CodeBlockMultipleTabs

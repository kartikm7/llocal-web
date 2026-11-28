import GradientASCII from "@/components/GradientASCII"
import CodeBlockMultipleTabs from "@/components/shadcn-studio/code-block/code-block-07"
export default function Page() {
  const ascii = `   ▄█   ▄█▄    ▄████████    ▄████████     ███      ▄██████▄     ▄████████
  ███ ▄███▀   ███    ███   ███    ███ ▀█████████▄ ███    ███   ███    ███
  ███▐██▀     ███    ███   ███    ███    ▀███▀▀██ ███    ███   ███    █▀ 
 ▄█████▀     ▄███▄▄▄▄██▀   ███    ███     ███   ▀ ███    ███   ███       
▀▀█████▄    ▀▀███▀▀▀▀▀   ▀███████████     ███     ███    ███ ▀███████████
  ███▐██▄   ▀███████████   ███    ███     ███     ███    ███          ███
  ███ ▀███▄   ███    ███   ███    ███     ███     ███    ███    ▄█    ███
  ███   ▀█▀   ███    ███   ███    █▀     ▄████▀    ▀██████▀   ▄████████▀ 
  ▀           ███    ███                                                 `
  return (
    <main className="font-mono min-h-dvh flex flex-col justify-center items-center border border-y-2 mx-40 relative">
      <div style={{ width: '100%', height: '100vh', position: 'absolute' }}>
        { // @ts-ignore 
          <GradientASCII
            colors={["#6c4600", "#f6f8ff", "#ffe38d", "#ffa500"]}
            shape="horizon"
            characters=" =+xX0S8#@"
            cellSize={18}
            density={0.8}
            glyphOpacity={0.85}
            glow={0.2}
            depthOfField={0}
            flicker={0.2}
            softness={0.5}
            scale={1}
            flow={0.5}
            speed={1}
            gradientOpacity={0.9}
            grain={0.08}
            variation={0}
            mouseInteraction
            scrambleRadius={0.1}
            clickEffect="wave"
            intro
            lightMode={false}
          />
        }
      </div>
      <div className="text-[#ffa500] text-center space-y-4" >
        <div className="sm:scale-75">
          <pre className="relative whitespace-pre leading-none overflow-hidden">{ascii}</pre>
          <pre className="absolute whitespace-pre leading-none left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -mx-5 my-5 opacity-50 overflow-hidden">{ascii}</pre>
        </div>
        <CodeBlockMultipleTabs />
      </div>
    </main>
  )
}

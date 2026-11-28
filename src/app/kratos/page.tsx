import Dither from "@/components/Dither"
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
      <div className="w-[100%] h-[100vh] absolute z-[-1]"      >
        {<Dither
          // @ts-ignore
          waveColor="#bcbcbc"
          // @ts-ignore
          backgroundColor="#000000"
          ditherMode="bayer"
          colorNum={4}
          pixelSize={2}
          waveSpeed={0.05}
          waveFrequency={3}
          waveAmplitude={0.3}
          mouseEffect="erase"
          mouseRadius={0.3}
          palette={[]}
          scale={1}
          contrast={1}
          brightness={0}
          mouseStrength={1}
          trail={0.5}
          enableMouseInteraction
          clickRipple
          intro
          disableAnimation={false}
        />}
      </div>
      <div className="text-[#ffa500] flex flex-col content-center gap-6" >
        <div className="text-center">
          <div className="sm:scale-75">
            <pre className="relative whitespace-pre leading-none overflow-hidden">{ascii}</pre>
            <pre className="absolute whitespace-pre leading-none left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -mx-5 my-5 opacity-50 overflow-hidden">{ascii}</pre>
          </div>
          <h2>aims to assist not replace</h2>
        </div>
        <CodeBlockMultipleTabs />
      </div>
    </main >
  )
}

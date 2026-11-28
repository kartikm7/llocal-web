import Dither from "@/components/Dither"
import CodeBlockMultipleTabs from "@/components/shadcn-studio/code-block/code-block-07"
import Image from "next/image";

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
    <main className="font-mono relative mx-5 flex flex-col items-center overflow-x-hidden border border-y-2 py-20 md:mx-40 md:py-0">
      <div className="flex w-full min-w-0 flex-col items-center justify-center min-h-[80dvh]">
        <div className="absolute inset-0 z-[-1] invert dark:invert-0">
          {<Dither
            // @ts-ignore
            waveColor="#bcbcbc"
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
        <div className="dark:text-[#ffa500] flex w-full min-w-0 flex-col items-center gap-6 px-4 md:px-0" >
          <div className="w-full min-w-0 text-center space-y-6">
            <div className="relative mx-auto w-fit max-w-full [zoom:0.4] sm:[zoom:0.6] md:[zoom:0.58] lg:[zoom:0.8]">
              <pre className="relative whitespace-pre leading-none overflow-hidden">{ascii}</pre>
              <pre aria-hidden className="pointer-events-none absolute whitespace-pre leading-none left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -mx-5 my-5 opacity-50 overflow-hidden select-none">{ascii}</pre>
            </div>
            <h2>aims to assist not replace</h2>
          </div>
          <CodeBlockMultipleTabs />
        </div>
      </div>
      <div>
        <Image src="/kratos-demo.png" alt="a screenshot of the llocal software with it's deepblue background" height={800} width={1200} className="border-2 mx-auto motion-preset-focus motion-delay-1500 motion-duration-2000 motion-ease-in-out w-[95%]" quality={100} />
      </div>
    </main >
  )
}

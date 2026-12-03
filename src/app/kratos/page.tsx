import Dither from "@/components/Dither"
import CodeBlockMultipleTabs from "@/components/shadcn-studio/code-block/code-block-07"
import { KratosFeatures } from "@/components/kratos-features"
import { KratosDemo } from "@/components/kratos-demo"
import { KratosAscii } from "@/components/kratos-ascii"

export default function Page() {
  return (
    <main className="font-mono relative mx-5 flex flex-col items-center overflow-x-hidden border border-y-2 py-20 md:mx-40 md:py-0">
      <div className="relative flex w-full min-w-0 flex-col items-center justify-center min-h-[80dvh]">
        <div className="absolute inset-0 z-[-1] invert dark:invert-0 [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)]">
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
            centerRadius={0.33}
            centerFeather={0.12}
          />}
        </div>
        <div className="dark:text-[#ffa500] flex w-full min-w-0 flex-col items-center gap-6 px-4 md:px-0" >
          <div className="w-full min-w-0 text-center space-y-6">
            <KratosAscii className="mx-auto max-w-[924px]" />
            <h2>aims to assist not replace</h2>
          </div>
          <CodeBlockMultipleTabs />
        </div>
      </div>
      <div className="w-full">
        <KratosDemo />
      </div>
      <KratosFeatures />
    </main >
  )
}

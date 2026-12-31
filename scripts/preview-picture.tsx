/**
 * What app/opengraph-image.png shows: the picture that messages and social media put with a link
 * to the site. It is not a page of the site. The README says how to take it again.
 */
import Image from 'next/image'
import { HeroArt } from '@/components/home/art'

export default function Picture() {
  return (
    <main className="hero-glow relative h-[630px] w-[1200px] overflow-hidden">
      <div className="absolute left-[76px] top-0 flex h-full w-[600px] flex-col justify-center">
        <div className="flex items-center gap-[20px]">
          <Image src="/lampflame.svg" alt="" width={36} height={72} />
          <span className="font-serif text-[52px] tracking-tight">Lamp Bible</span>
        </div>
        <h1 className="mt-[34px] font-serif text-[82px] leading-[1.04] tracking-[-0.02em]">
          Read, study
          <br />
          and write.
        </h1>
        <p className="mt-[30px] text-[30px] leading-[1.4] text-muted">
          Free on iPhone and iPad, with a Mac beta.
        </p>
      </div>
      <div className="absolute left-[716px] top-[52px]">
        <div aria-hidden="true" className="lamplight pointer-events-none absolute -inset-x-24 -top-10 bottom-0" />
        <div className="relative w-[290px] [zoom:1.42]">
          <HeroArt height="h-[430px]" />
        </div>
      </div>
    </main>
  )
}

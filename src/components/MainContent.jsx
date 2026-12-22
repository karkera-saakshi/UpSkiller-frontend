// import { img } from '../content.js'

// export default function MainContent({ data }) {
//   return (
//     <section id="details" className="grid items-center gap-12 py-16 pl-6 md:grid-cols-2 md:py-24 md:pl-16">
//       <div className="pr-6 md:pr-0">
//         <h2 className="font-serif text-[40px] leading-[44px] text-editorial md:text-[56px] md:leading-[60px]">{data.heading}</h2>
//         <p className="mt-8 max-w-md text-lg leading-8">{data.body}</p>
//       </div>
//       {data.side ? (
//         <img src={img(data.side)} alt={data.sideAlt} className="aspect-[4/3] w-full rounded-l-3xl object-cover" />
//       ) : (
//         <blockquote className="rounded-l-3xl bg-editorial p-8 font-serif text-[32px] leading-10 text-ivory md:p-16">{data.note}</blockquote>
//       )}
//     </section>
//   )
// }


import { img } from '../content.js'

const blendedImageMask = {
  WebkitMaskImage: 'radial-gradient(ellipse 86% 84% at 54% 50%, #000 62%, transparent 100%)',
  maskImage: 'radial-gradient(ellipse 86% 84% at 54% 50%, #000 62%, transparent 100%)',
}

export default function MainContent({ data }) {
  return (
    <section
      id="details"
      className="grid items-center gap-12 py-16 pl-6 pr-0 md:grid-cols-2 md:py-24 md:pl-16 md:pr-0"
    >
      <div className="pr-6 md:pr-4">
        <h2 className="font-serif text-[40px] leading-[44px] text-editorial md:text-[56px] md:leading-[60px]">
          {data.heading}
        </h2>
        <p className="mt-8 max-w-md text-lg leading-8">{data.body}</p>
      </div>

      {data.side ? (
        <div className="relative w-full justify-self-end overflow-hidden rounded-l-3xl bg-ivory">
          <img
            src={img(data.side)}
            alt={data.sideAlt}
            style={blendedImageMask}
            className="aspect-[4/3] w-full object-cover object-right"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-ivory/35" />
        </div>
      ) : (
        <blockquote className="justify-self-end rounded-l-3xl bg-editorial p-8 font-serif text-[32px] leading-10 text-ivory md:p-16">
          {data.note}
        </blockquote>
      )}
    </section>
  )
}
// import { img } from '../content.js'

// const blendedImageMask = {
//   WebkitMaskImage: 'radial-gradient(closest-side, #000 72%, transparent 100%)',
//   maskImage: 'radial-gradient(closest-side, #000 72%, transparent 100%)',
// }

// export default function MainContent({ data }) {
//   return (
//     <section
//       id="details"
//       className="grid items-center gap-12 py-16 pl-6 pr-0 md:grid-cols-2 md:py-24 md:pl-16 md:pr-0"
//     >
//       <div className="pr-6 md:pr-4">
//         <h2 className="font-serif text-[40px] leading-[44px] text-editorial md:text-[56px] md:leading-[60px]">
//           {data.heading}
//         </h2>
//         <p className="mt-8 max-w-md text-lg leading-8">{data.body}</p>
//         {data.features && (
//   <ul className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
//     {data.features.map((text) => (
//       <li key={text} className="rounded-lg border-l-4 border-editorial bg-white p-5 text-base font-semibold leading-7 text-ink shadow-md motion-safe:transition-transform motion-safe:hover:-translate-y-1">
//         {text}
//       </li>
//     ))}
//   </ul>
// )}
//       </div>

//       {data.side ? (
//         <img
//           src={`img/${data.side}.png`}
//           alt={data.sideAlt}
//           style={blendedImageMask}
//           className="aspect-square w-full max-w-md justify-self-center mix-blend-multiply"
//         />
//       ) : (
//         <blockquote className="justify-self-end rounded-l-3xl bg-editorial p-8 font-serif text-[32px] leading-10 text-ivory md:p-16">
//           {data.note}
//         </blockquote>
//       )}
//     </section>
//   )
// }

import { img } from '../content.js'

const blendedImageMask = {
  WebkitMaskImage: 'radial-gradient(closest-side, #000 72%, transparent 100%)',
  maskImage: 'radial-gradient(closest-side, #000 72%, transparent 100%)',
}

export default function MainContent({ data }) {
  return (
    <section id={data.id} className="grid items-center gap-12 px-6 py-16 md:grid-cols-2 md:px-16 md:py-24">
      <div className={`w-full max-w-xl ${data.imageLeft ? 'md:justify-self-end' : ''}`}>
        <h2 className="font-serif text-[40px] leading-[44px] text-editorial md:text-[56px] md:leading-[60px]">
          {data.heading}
        </h2>
        <p className="mt-8 max-w-md text-lg leading-8">{data.body}</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {data.features.map((text) => (
            <li key={text} className="rounded-lg bg-[#C4BEBC] p-4 text-sm leading-6 text-ink motion-safe:transition-transform motion-safe:hover:-translate-y-1">
              {text}
            </li>
          ))}
        </ul>
      </div>

      <img
        src={img(data.image)}
        alt={data.alt}
        style={blendedImageMask}
        className={`aspect-square w-full max-w-md justify-self-center object-cover mix-blend-multiply ${data.imageLeft ? 'md:order-first' : ''}`}
      />
    </section>
  )
}
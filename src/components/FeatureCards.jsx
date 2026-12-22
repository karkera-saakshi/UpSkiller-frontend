export default function FeatureCards({ data }) {
  return (
    <section className="px-6 pb-24 md:px-16">
      <h2 className="mb-8 max-w-xl font-serif text-[40px] leading-[44px] text-editorial">{data.cardsTitle}</h2>
      <div className="grid gap-4 md:grid-cols-5 md:grid-rows-2">
        {data.cards.map(([title, text, to], i) => {
          const Tag = to ? 'a' : 'article'
          return (
            <Tag key={title} href={to ? `#${to}` : undefined}
              className={`flex flex-col justify-end rounded-3xl border-4 border-editorial bg-editorial p-8 text-ivory transition-colors hover:border-coral ${i === 0 ? 'min-h-[320px] md:col-span-3 md:row-span-2 md:min-h-[480px]' : 'min-h-[232px] md:col-span-2'}`}>
              <span className="mb-4 h-1 w-12 bg-coral" />
              <h3 className={`font-serif ${i === 0 ? 'text-[40px] leading-[44px]' : 'text-[28px] leading-8'}`}>{title}</h3>
              <p className="mt-2 max-w-sm leading-6">{text}</p>
            </Tag>
          )
        })}
      </div>
    </section>
  )
}


// export default function FeatureCards({ page, data }) {
//   const section = page === 'home' ? data.learnersSection : null
//   const hasFeatured = Boolean(section?.featuredCard)

//   return (
//     <section className="px-6 pb-24 md:px-16">
//       <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
//         <h2 className="max-w-xl font-serif text-[40px] leading-[44px] text-editorial">
//           {section ? section.heading : data.cardsTitle}
//         </h2>

//         {section && (
//           <a
//             href={section.ctaHref || '#learners'}
//             className="rounded-lg border-2 border-editorial px-5 py-2.5 font-bold text-editorial transition-colors hover:bg-editorial hover:text-ivory"
//           >
//             {section.ctaLabel || 'Browse Courses →'}
//           </a>
//         )}
//       </div>

//       <div
//         className={`grid gap-4 md:grid-cols-5 ${
//           hasFeatured ? 'md:auto-rows-fr' : 'md:grid-rows-2'
//         }`}
//       >
//         {hasFeatured && (
//           <article className="flex flex-col justify-end rounded-3xl border-4 border-editorial bg-editorial p-8 text-ivory transition-colors hover:border-coral md:col-span-2 md:row-span-2">
//             <span className="mb-4 h-1 w-12 bg-coral" />
//             <h3 className="font-serif text-[36px] leading-[40px]">
//               {section.featuredCard.title}
//             </h3>
//             <p className="mt-3 max-w-sm leading-6 text-ivory/90">
//               {section.featuredCard.subtitle}
//             </p>
//           </article>
//         )}

//         {data.cards.map(([title, text, to], i) => {
//           const Tag = to ? 'a' : 'article'
//           const cardLayout = hasFeatured
//             ? 'min-h-[220px] md:col-span-3'
//             : i === 0
//               ? 'min-h-[320px] md:col-span-3 md:row-span-2 md:min-h-[480px]'
//               : 'min-h-[232px] md:col-span-2'

//           return (
//             <Tag
//               key={title}
//               href={to ? `#${to}` : undefined}
//               className={`flex flex-col justify-end rounded-3xl border-4 border-editorial bg-editorial p-8 text-ivory transition-colors hover:border-coral ${cardLayout}`}
//             >
//               <span className="mb-4 h-1 w-12 bg-coral" />
//               <h3
//                 className={`font-serif ${
//                   !hasFeatured && i === 0
//                     ? 'text-[40px] leading-[44px]'
//                     : 'text-[28px] leading-8'
//                 }`}
//               >
//                 {title}
//               </h3>
//               <p className="mt-2 max-w-sm leading-6">{text}</p>
//             </Tag>
//           )
//         })}
//       </div>
//     </section>
//   )
// }
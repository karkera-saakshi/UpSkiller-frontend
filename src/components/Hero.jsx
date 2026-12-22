// import { img } from '../content.js'

// const go = (to) => {
//   if (to) window.location.hash = to
//   else document.getElementById('details').scrollIntoView()
// }

// export default function Hero({ page, data }) {
//   const home = page === 'home'
//   if (home) return (
//     <header>
//       <div className="relative flex min-h-screen items-center bg-cover bg-center p-6 text-ivory md:p-16"
//         style={{ backgroundImage: `url(${img(data.image)})` }}>
//         <div className="absolute inset-0 bg-editorial/60" />
//         <div className="relative">
//           <h1 className="whitespace-nowrap font-serif text-[20px] leading-6 text-[#FFF600] min-[360px]:text-[24px] min-[360px]:leading-7 sm:text-[48px] sm:leading-[52px] lg:text-[72px] lg:leading-[76px]">{data.title}</h1>
//           <p className="mt-6 max-w-md text-lg leading-7">{data.intro}</p>
//           <div className="mt-8 flex flex-wrap gap-4">
//             <a href="#learners" className="rounded-lg bg-coral px-8 py-4 font-bold text-ink transition-colors hover:bg-ivory">Start as a learner</a>
//             <a href="#teachers" className="rounded-lg border-4 border-ivory px-8 py-3 font-bold transition-colors hover:bg-ivory hover:text-ink">Start as a teacher</a>
//           </div>
//         </div>
//       </div>
//     </header>
//   )
//   const picture = (
//     <img src={img(data.image)} alt={data.alt}
//       className={"aspect-square w-full rounded-2xl object-cover"} />
//   )
//   return (
//     <header className="p-2 md:p-4">
//       <div className="rounded-3xl bg-editorial px-4 pb-16 pt-8 text-ivory md:px-12">
//         <a href="#home" className="font-bold underline decoration-coral decoration-4 underline-offset-8">Back to home</a>
//         <div className="mt-12 grid gap-8 lg:grid-cols-12">
//           <div className="lg:col-span-8">
//             <h1 className="font-serif text-[48px] leading-[52px] md:text-[72px] md:leading-[76px]">{data.title}</h1>
//             <p className="mt-6 max-w-md text-lg leading-7">{data.intro}</p>
//           </div>
//           {data.note && (
//             <p className="self-start border-l-4 border-coral pl-4 leading-6 lg:col-span-3 lg:col-start-10">{data.note}</p>
//           )}
//         </div>
//         <div className="mx-auto mt-12 max-w-xl lg:ml-24">{picture}</div>
//       </div>
//       <div className="relative -mt-8 ml-4 w-fit rounded-t-2xl bg-ivory p-4 md:ml-16">
//         <button onClick={() => go(data.to)} className="rounded-lg bg-coral px-8 py-4 font-bold text-ink transition-colors hover:bg-ink hover:text-white">
//           {data.cta}
//         </button>
//       </div>
//     </header>
//   )
// }


import { hero, img } from '../content.js'

const scrollTo = (id) => document.getElementById(id).scrollIntoView()

export default function Hero() {
  return (
    <header>
      <div className="relative flex min-h-screen items-center bg-cover bg-center p-6 text-ivory md:p-16"
        style={{ backgroundImage: `url(${img(hero.image)})` }}>
        <div className="absolute inset-0 bg-editorial/60" />
        <div className="relative">
          <h1 className="whitespace-nowrap font-serif text-[20px] leading-6 text-[#FFF600] min-[360px]:text-[24px] min-[360px]:leading-7 sm:text-[48px] sm:leading-[52px] lg:text-[72px] lg:leading-[76px]">{hero.title}</h1>
          <p className="mt-6 max-w-md text-lg leading-7">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button onClick={() => scrollTo('details')} className="rounded-lg bg-coral px-8 py-4 font-bold text-ink transition-colors hover:bg-ivory">Start as a learner</button>
            <button onClick={() => scrollTo('instructors')} className="rounded-lg border-4 border-ivory px-8 py-3 font-bold transition-colors hover:bg-ivory hover:text-ink">Start as a teacher</button>
          </div>
        </div>
      </div>
    </header>
  )
}

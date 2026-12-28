import Image from 'next/image'
import React from 'react'

function page() {
  return (
    <main className="text-[#10151C]">
              <header className="bg-[#F2F4F5]">
        <div className="mx-auto max-w-6xl px-6 py-8 md:py-16">
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Gallery page 
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#4A5560]">
           Our company event and our comping staff working together to achieve our goals. We believe in teamwork and collaboration, and we strive to create a positive and inclusive work environment for all our employees.
          </p>
        </div>
      </header>
       <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-14">
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {photos.map((p, i) => (
                  <li
                    key={p.src}
                    className="group overflow-hidden rounded-xl border border-[#D9DEE2] bg-white"
                  >
                    <figure>
                      {/* Portrait frame so faces and groups are not cropped */}
                      <div className="relative aspect-[3/4] overflow-hidden bg-[#F2F4F5]">
                        <Image
                          src="/Images/gallery1.png"
                          alt={p.alt}
                          fill
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                          className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          priority={i < 4}
                        />
                      </div>
                      <figcaption className="border-t-4 mb-4 border-[#FFC400] p-3 text-xs leading-snug text-[#4A5560] sm:text-sm">
                        {p.caption}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
        </main>
  )
}

export default page
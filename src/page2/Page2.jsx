import React from 'react'

function Page2({era_name,para_value}) {
  return (
    <section className="px-20 ">
  <div class="flex items-center  gap-24 ">
            
            <h1 className="bg-[#B9FF66]  rounded text-6xl font-semibold leading-none">
            {era_name}
            </h1>

            <p className="w-[45%] text-lg font-medium leading-relaxed">
            {para_value}
            </p>

        </div>
    </section>
  )
}

export default Page2

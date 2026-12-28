import Button from '../button.jsx'
import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from "gsap"
import PixelBackground from '../pixelbackground.jsx'

const Hero = () => {
  const buttonRef = useRef(null)
  const cardRef = useRef(null)

  useGSAP(() => {
    gsap.from('.hero-text-anim', {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power2.out"
    })

    gsap.from(buttonRef.current, {
      y: 30,
      opacity: 0,
      duration: 1,
      delay: 0.8,
      ease: "bounce.out"
    })

    gsap.from(cardRef.current, {
      x: 50,
      opacity: 0,
      duration: 1,
      delay: 0.4,
      ease: "power2.out"
    })
  })

  return (
    <div className='hero-layout relative overflow-hidden min-h-screen'>

      <PixelBackground
        cloudImages={['/clouds 1-Photoroom.png', '/clouds 4-Photoroom.png']}
        windImage="/assets/wind.png"
      />

      <header className='flex flex-col justify-center w-full md:px-20 px-5 relative z-10 min-h-screen pt-28 pb-12'>

        {/* mobile ordering */}
        <div className='max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center'>

          <div className='order-1 md:order-none md:col-start-1 md:row-start-1 md:self-end text-center md:text-left px-4 md:px-0 z-10'>
            <h1 className="hero-text-anim text-4xl md:text-6xl font-bold leading-tight text-black drop-shadow-[3px_3px_0_rgba(0,0,0,0.4)]">
              Hey! I'm
            </h1>
          </div>

          {/* 2. ASCII Card*/}
          <div
            ref={cardRef}
            className='order-2 md:order-none md:col-start-2 md:row-start-1 md:row-span-3 flex justify-center'
          >
            <div
              className="w-full max-w-[340px] transition-transform duration-300 hover:-translate-y-2 hover:-translate-x-2 flex flex-col"
              style={{
                background: '#ece9d8',
                border: '4px solid #000',
                boxShadow: '10px 10px 0 #000',
              }}
            >
              {/* Titlebar */}
              <div className="flex justify-between items-center px-4 py-2 border-b-4 border-black shrink-0" style={{ background: 'linear-gradient(90deg, #0058e6 0%, #3a6ea5 100%)' }}>
                <span className="text-white font-bold tracking-wider text-sm" style={{ textShadow: "1px 1px 0 #000" }}>
                  portrait.png
                </span>
                <div className="flex gap-1">
                  <div className="w-3 h-3 bg-white border border-black"></div>
                  <div className="w-3 h-3 bg-white border border-black"></div>
                </div>
              </div>

              {/* Image Content */}
              <div className="p-2 bg-black m-1 border border-black flex-grow flex items-center justify-center overflow-hidden aspect-[3/4]">
                <img
                  src="/ascii.png"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', imageRendering: 'pixelated' }}
                />
              </div>

              {/* Status Bar */}
              <div className="px-2 py-1 text-[10px] border-t-2 border-black bg-[#ece9d8] flex justify-between font-bold shrink-0">
                <span>ASCII_RENDER.MODE</span>
                <span>100%</span>
              </div>
            </div>
          </div>

          {/* bottom text */}
          <div className='order-3 md:order-none md:col-start-1 md:row-start-2 md:self-start text-center md:text-left mt-2 md:mt-0 px-4 md:px-0 z-10'>
            <h1 className="hero-text-anim text-4xl md:text-6xl font-bold leading-tight text-black drop-shadow-[3px_3px_0_rgba(0,0,0,0.4)]">
              Adeeb Mohamed
            </h1>
          </div>

        {/* 4. Button */}
<div
  className='order-4 md:col-start-1 md:row-start-3 md:self-start flex justify-center md:justify-start mt-4 md:mt-6 mb-6 md:mb-10 leading-tight text-black drop-shadow-[3px_3px_0_rgba(0,0,0,0.4)] z-10 cursor-pointer select-none'
  ref={buttonRef}
  onClick={(e) => {
    const line = e.currentTarget.querySelector('[data-underline]')
    if (line) {
      line.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
      line.style.transform = 'scaleX(1)'
    }

    const el = document.getElementById("desktop")
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }}
>
  {/* size control */}
  <div className='relative inline-flex flex-col items-center scale-[1.8] md:scale-[1.5] origin-center md:origin-left transition-transform duration-200 hover:scale-[1.85] md:hover:scale-[1.9] active:scale-[1.05] md:active:scale-[1.15]'>
    <Button text="See My Work" />

    {/* Underline */}
    <span
      data-underline
      className='block w-full h-[3px] md:h-[4px] mt-1 bg-black rounded-full origin-left scale-x-0'
    />
  </div>
</div>

        </div>
      </header>
    </div>
  )
}

export default Hero
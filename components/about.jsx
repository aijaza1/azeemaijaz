import React from 'react'
import Image from 'next/image'
import Link from 'next/link'


const about = () => {
  return (
    <div id='about' className='w-full md:h-screen p-2 flex items-start py-16'>
        <div className='max-w-[1240px] m-auto md:grid grid-cols-3 gap-8'>
            <div className='col-span-2'>
                <p className='uppercase text-xl tracking-widest text-[#DA0037] mt-8'>About</p>
                <h2 className='py-4'>Who I Am</h2>

                <p className='py-2 text-gray-600'>My interest in programming started in high school and eventually led me to pursue a degree in Computer Science at Virginia Commonwealth University. I've always enjoyed problem-solving and the creativity that comes with building software.</p>

                <p className='py-2 text-gray-600'>Since graduating, I've gained professional experience in testing and development, along with experience working on personal projects and exploring different technologies. I've had the opportunity to work with various programming languages and tools, continually expanding my technical skills and understanding of software engineering.</p>

                <p className='py-2 text-gray-600'>I enjoy taking on new challenges, learning new technologies, and finding ways to improve how software is built and tested. I'm always looking to grow my knowledge and apply what I learn to new projects and experiences.</p>
      
            </div>

                
                <Image
                    src="/assets/mypic.png"
                    alt="/"
                    height='500'
                    width='500'
                    className="w-4/6 h-4/6 md:w-full md:h-auto m-auto shadow-xl shadow-gray-400 rounded-full flex items-center justify-center p-3 hover:scale-105 ease-in duration-300"
                />


        </div>

    </div>
    

  )
}

export default about
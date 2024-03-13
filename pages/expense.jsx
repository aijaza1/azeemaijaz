import Image from 'next/image';
import React from 'react';
import '../app/globals.css'
import expenseimg from '/public/assets/projects/expensetracker.png';
import { RiRadioButtonFill } from 'react-icons/ri';
import Link from 'next/link';
import Navbar from "../components/Navbar";



const expense = () => {
    return (

    
        <><div>
          
          <Navbar />
    
        </div>
        
        <div className='w-full'>
            <div className='w-screen h-[30vh] lg:h-[40vh] relative'>
              <div className='absolute top-0 left-0 w-full h-[30vh] lg:h-[40vh] bg-black/80 z-10' />
                
              <Image
          className='absolute z-1'
          layout='fill'
          objectFit='cover'
          src={expenseimg}
          alt='/'
        />
                
                <div className='absolute top-[70%] max-w-[1240px] w-full left-[50%] right-[50%] translate-x-[-50%] translate-y-[-50%] text-white z-10 p-2'>
                  <h2>Expense Tracker</h2>
                  <h3>Personal Project</h3>
                </div>
    
              </div>
    
              <div className='max-w-[1240px] mx-auto p-2 grid md:grid-cols-5 gap-8 pt-8'>
                <div className='col-span-4'>
                  <h2 className='mb-5'>Project Overview</h2>
                  <p>With this tool, users can efficiently manage their finances by creating and categorizing transactions, tracking income and expenses, and visualizing financial data through interactive charts. The application features CRUD operations for managing categories and transactions, a user-friendly grid with paging and sorting functionalities, and a dynamic dashboard displaying key financial metrics. Utilizing Microsoft SQL Server for data storage, this project provides valuable insights and practical demonstrations for both financial management and Asp.Net Core MVC development.</p>
          
    
                  <a href='https://github.com/aijaza1/Expense-Tracker' alt='/' target='_blank'>
                    <button className='px-8 py-2 mt-4 mr-8'>Source Code</button>
                  </a>
                  
                </div>
                <div className='col-span-4 md:col-span-1 shadow-xl shadow-gray-400 rounded-xl p-4'>
                  <div className='p-2'>
                    
                    <p className='text-center font-bold pb-2'>Technologies</p>
                    <div className='grid grid-cols-3 md:grid-cols-1'>
                      <p className='text-gray-600 py-2 flex items-center'>
                        <RiRadioButtonFill /> C#
                      </p>
    
                      <p className='text-gray-600 py-2 flex items-center'>
                        <RiRadioButtonFill /> Asp.Net Core MVC
                      </p>
    
                      <p className='text-gray-600 py-2 flex items-center'>
                        <RiRadioButtonFill /> Microsoft SQL Server
                      </p>

                      <p className='text-gray-600 py-2 flex items-center'>
                        <RiRadioButtonFill /> HTML
                      </p>

                      <p className='text-gray-600 py-2 flex items-center'>
                        <RiRadioButtonFill /> CSS
                      </p>

                      <p className='text-gray-600 py-2 flex items-center'>
                        <RiRadioButtonFill /> Bootstrap
                      </p>

                      <p className='text-gray-600 py-2 flex items-center'>
                        <RiRadioButtonFill /> JavaScript
                      </p>
    
                     
                    </div>
    
                  </div>
                </div>
                <Link href='/#projects'>
                  <p className='underline cursor-pointer'>Back</p>
                </Link>
                
              </div>
    
          </div></>
    
      
      )
};

export default expense;
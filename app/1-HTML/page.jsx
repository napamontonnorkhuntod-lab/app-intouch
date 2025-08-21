"use client"
import React from 'react'
import "./css/page.css";
import { motion } from "framer-motion";
import { Button } from "@mui/material";
import Link from "next/link";

function page() {
  return (
    <>
        <div className="flex">
            <div>1-HTML-Page</div> - <Button variant="contained">
                <Link href="/">
                    Back
                </Link>
            </Button>
        </div>
        <div className='w-full background-pattern py-[100px] relative '>                       
            <svg 
                style={{
                    position: 'absolute',
                    top: 0,
                    right: '0',
                    width: '150',
                    height: 'auto',
                    zIndex: 0,
                }}
                fill="#F1D7A6" 
                viewBox="0 0 128 128" 
                xmlns="http://www.w3.org/2000/svg" 
                stroke="#F1D7A6">
                    <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                    <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                    <g id="SVGRepo_iconCarrier"> <title></title> <g id="Grid"> 
                    <path d="M105.67,29.15v-3a4.53,4.53,0,1,0,0-9H21.33a4.53,4.53,0,1,0,0,9v3a7.53,7.53,0,1,1,0-15h84.34a7.53,7.53,0,1,1,0,15.05Z"></path> <path d="M28.1,113.5c-7.47,0-13.55-7.43-13.55-16.56S20.63,80.37,28.1,80.37,41.65,87.8,41.65,96.94,35.58,113.5,28.1,113.5Zm0-30.13c-5.81,0-10.55,6.09-10.55,13.57S22.29,110.5,28.1,110.5s10.55-6.08,10.55-13.56S33.92,83.37,28.1,83.37Z"></path> <path d="M28.1,53.25a7.53,7.53,0,0,1-7.52-7.52V27.65a7.53,7.53,0,1,1,15.05,0V45.73A7.54,7.54,0,0,1,28.1,53.25Zm0-30.13a4.53,4.53,0,0,0-4.52,4.53V45.73a4.53,4.53,0,0,0,9.05,0V27.65A4.53,4.53,0,0,0,28.1,23.12Z"></path> <path d="M28.1,83.37a1.5,1.5,0,0,1-1.5-1.5V51.75a1.5,1.5,0,0,1,3,0V81.87A1.5,1.5,0,0,1,28.1,83.37Z"></path> <path d="M64,53.25a7.53,7.53,0,0,1-7.52-7.52V27.65a7.53,7.53,0,1,1,15.05,0V45.73A7.54,7.54,0,0,1,64,53.25Zm0-30.13a4.53,4.53,0,0,0-4.52,4.53V45.73a4.53,4.53,0,0,0,9.05,0V27.65A4.53,4.53,0,0,0,64,23.12Z"></path> <path d="M64,83.37a1.5,1.5,0,0,1-1.5-1.5V51.75a1.5,1.5,0,0,1,3,0V81.87A1.5,1.5,0,0,1,64,83.37Z"></path> <path d="M99.65,107.48A13.56,13.56,0,1,1,113.2,93.93,13.57,13.57,0,0,1,99.65,107.48Zm0-24.11A10.56,10.56,0,1,0,110.2,93.93,10.57,10.57,0,0,0,99.65,83.37Z"></path> <path d="M99.65,53.25a7.54,7.54,0,0,1-7.53-7.52V27.65a7.53,7.53,0,1,1,15,0V45.73A7.53,7.53,0,0,1,99.65,53.25Zm0-30.13a4.54,4.54,0,0,0-4.53,4.53V45.73a4.53,4.53,0,0,0,9,0V27.65A4.52,4.52,0,0,0,99.65,23.12Z"></path> <path d="M99.65,83.37a1.5,1.5,0,0,1-1.5-1.5V51.75a1.5,1.5,0,0,1,3,0V81.87A1.5,1.5,0,0,1,99.65,83.37Z"></path> <path d="M64,114.45a107.83,107.83,0,0,1-11.37-.6,7.52,7.52,0,0,1-5.26-2.75,4.69,4.69,0,0,1-1-3.67l3.45-21.84a5.71,5.71,0,0,1,6.25-4.68,76,76,0,0,0,15.82,0,5.71,5.71,0,0,1,6.25,4.67l3.46,21.86a4.76,4.76,0,0,1-1,3.66,7.56,7.56,0,0,1-5.26,2.75A108.16,108.16,0,0,1,64,114.45ZM55.49,83.88a2.68,2.68,0,0,0-2.68,2.2l-3.46,21.83a1.8,1.8,0,0,0,.4,1.37,4.63,4.63,0,0,0,3.19,1.59,106.2,106.2,0,0,0,22.12,0h0a4.63,4.63,0,0,0,3.19-1.59,1.79,1.79,0,0,0,.41-1.35L75.2,86.06a2.7,2.7,0,0,0-3-2.17,77.88,77.88,0,0,1-16.44,0Z"></path> <rect height="3" width="24.1" x="33.38" y="26.15"></rect> <rect height="3" width="24.1" x="69.53" y="26.15"></rect> </g> </g>
            </svg>
            <svg 
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '0',
                    width: '150',
                    height: 'auto',
                    zIndex: 0,
                }}
                fill="#F1D7A6" 
                viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <title></title> <g id="Grid"> <path d="M99.1,97.14H59.3a1.5,1.5,0,0,1-1.5-1.5V51.86a21.4,21.4,0,0,1,42.8,0v8.87c6.28-2.25,10.28-2.24,12.51,0,2.62,2.67,4.16,9.27-12.74,35.69A1.51,1.51,0,0,1,99.1,97.14Zm-38.3-3H98.28c15.39-24.2,14-29.93,12.69-31.28-.82-.83-3.39-1.76-11.3,1.45a1.54,1.54,0,0,1-1.41-.15,1.52,1.52,0,0,1-.66-1.25v-11a18.4,18.4,0,1,0-36.8,0Z"></path> <path d="M99.1,105.1H59.3a1.5,1.5,0,1,1,0-3H99.1a1.5,1.5,0,0,1,0,3Z"></path> <path d="M52.71,89.18H28.65a1.51,1.51,0,0,1-1.27-.69C10.48,62.07,12,55.47,14.64,52.8c2.23-2.27,6.23-2.28,12.51,0V43.9a21.4,21.4,0,0,1,34-17.3A1.5,1.5,0,0,1,59.38,29,18.4,18.4,0,0,0,30.15,43.9V55a1.52,1.52,0,0,1-.66,1.25,1.54,1.54,0,0,1-1.41.15c-7.91-3.21-10.48-2.28-11.3-1.45-1.32,1.35-2.7,7.08,12.69,31.28H52.71a1.5,1.5,0,1,1,0,3Z"></path> <path d="M53.33,97.14H28.46a1.5,1.5,0,1,1,0-3H53.33a1.5,1.5,0,0,1,0,3Z"></path> </g> </g>
            </svg>
                            
            <svg
                style={{
                    position: 'absolute',
                    bottom: '50%',
                    left: '10',
                    width: '150',
                    height: 'auto',
                    zIndex: 0,
                }}
                version="1.1"
                id="Uploaded_to_svgrepo_com"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                xmlSpace="preserve"
                fill="#F1D7A6"
            >
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
            <g id="SVGRepo_iconCarrier">
                <path
                className="feather_een"
                d="M30,12l-1.328-1.106C25.613,8.344,21.929,6.655,18.001,6l0-1c0-0.552-0.448-1-1-1H15
                    c-0.552,0-1,0.448-1,1l0,1c-3.929,0.655-7.612,2.344-10.672,4.894L2,12c-0.552,0-1,0.448-1,1v1c0,0.552,0.448,1,1,1l1.609,10.456
                    C3.834,26.92,5.093,28,6.574,28h18.853c1.481,0,2.74-1.08,2.965-2.544L30,15c0.552,0,1-0.448,1-1v-1C31,12.448,30.552,12,30,12z
                    M3.968,11.662c2.92-2.434,6.446-4.05,10.197-4.676L15,6.847V5h2l0.001,1.847l0.835,0.139c3.75,0.625,7.276,2.242,10.196,4.675
                    L28.438,12H3.562L3.968,11.662z M30,14h-0.858l-1.739,11.304C27.253,26.28,26.413,27,25.426,27H6.574
                    c-0.987,0-1.827-0.72-1.977-1.696L2.858,14H2v-1h28V14z"
                style={{ fill: '#F1D7A6' }}
                />
            </g>
            </svg>


            <div className="pl-[150px] z-1">
                <motion.p 
                    initial={{opacity:0, scale:0}}
                    whileInView={{opacity:1, scale:1}}
                    transition={{
                        type:'spring',
                        stiffness:100,
                        damping:10,
                        delay:0.3,
                    }}
                    className="heading"                                
                >RECOMMENDED</motion.p>
                <motion.p class="subheading"
                    initial={{opacity:0, scale:0}}
                    whileInView={{opacity:1, scale:1}}
                    transition={{
                        type:'spring',
                        stiffness:100,
                        damping:10,
                        delay:0.4,
                    }}
                >Recipes</motion.p> 
                <div className="overflow-x-hidden">
                    <div className="flex ">
                        {
                            [...Array(7)].map((e,i)=>(
                                <motion.div 
                                    className="p-2"
                                    initial={{opacity:0, y:-100}}
                                    whileInView={{opacity:1, y:0}}
                                    transition={{
                                      type:'spring',
                                      stiffness:100,
                                      damping:10,
                                      delay:i * 0.3,
                                    }}
                                    key={i}
                                >
                                    <div className="menu w-[250px] h-[400px] " >
                                        <img src="/image/menu.jpg"  className='object-cover w-full h-full rounded'/>
                                    </div>
                                </motion.div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default page
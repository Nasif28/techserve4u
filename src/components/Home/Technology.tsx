'use client';
import React from 'react';
import Hope from '../SVG/Hope';
import Image from 'next/image';
import Javascript from '../SVG/Technology/Javascript';
import Python from '../SVG/Technology/Python';
import Java from '../SVG/Technology/Java';
import Nodejs from '../SVG/Technology/Nodejs';
import Reactjs from '../SVG/Technology/Reactjs';
import Mongodb from '../SVG/Technology/Mongodb';
import Redis from '../SVG/Technology/Redis';
import Postgresql from '../SVG/Technology/Postgresql';
import Docker from '../SVG/Technology/Docker';
import AWS from '../SVG/Technology/AWS';
import Jenkins from '../SVG/Technology/Jenkins';
import { motion } from 'framer-motion';

const Technology = () => {
    const techComponents = [
        { name: 'JAVASCRIPT', Component: Javascript },
        { name: 'PYTHON', Component: Python },
        { name: 'JAVA', Component: Java },
        { name: 'NODEJS', Component: Nodejs },
        { name: 'REACTJS', Component: Reactjs },
        { name: 'MONGODB', Component: Mongodb },
        { name: 'REDIS', Component: Redis },
        { name: 'POSTGRESQL', Component: Postgresql },
        { name: 'DOCKER', Component: Docker },
        { name: 'AWS', Component: AWS },
        { name: 'JENKINS', Component: Jenkins },
    ];

    return (
        <section
            className="relative bg-backPrimary py-10 text-white lg:py-20"
            id="talent"
        >
            {/* Decorative Element */}
            <motion.div
                animate={{
                    scale: [1, 1.5, 1.5, 1, 1],
                    rotate: [0, 0, 180, 180, 0],
                    borderRadius: ['0%', '0%', '50%', '50%', '0%'],
                }}
                transition={{
                    duration: 2,
                    ease: 'easeInOut',
                    times: [0, 0.2, 0.5, 0.8, 1],
                    repeat: Infinity,
                    repeatDelay: 1,
                }}
                className="absolute left-4 top-4 sm:left-10 sm:top-10"
            >
                <Hope
                    width="70"
                    height="70"
                    className="h-[70px] w-[70px] lg:h-[160px] lg:w-[160px]"
                />
            </motion.div>

            {/* Main Content */}
            <div className="space-y-2 sm:space-y-4 lg:space-y-10">
                <div className="space-y-6 text-center">
                    <p className="text-md mx-auto w-max rounded-full bg-backTitle/80 px-4 py-1 font-bold text-titleText">
                        Tech Stack
                    </p>

                    <h2 className="heading mx-auto max-w-[650px] !text-white">
                        Technology We Use to Build Great Products
                    </h2>
                </div>

                <div className="flex flex-col items-center gap-2 2xl:flex-row 2xl:gap-10">
                    {/* Image Section */}
                    <div className="relative mx-auto w-full overflow-hidden rounded-xl p-4 pb-4 md:pb-10 lg:w-[75vw] 2xl:w-[50vw] 2xl:rounded-l-none 2xl:rounded-r-[2xl] 2xl:p-0">
                        <Image
                            src="/image/Tech.png"
                            alt="techserve4u Hero"
                            width={654}
                            height={481}
                            className="w-full rounded-3xl object-cover 2xl:rounded-l-none 2xl:rounded-r-[30px]"
                        />
                    </div>

                    {/* Tech Stack Boxes */}
                    <div className="flex flex-wrap justify-center gap-2 px-2 sm:gap-4 lg:gap-10 lg:px-5 2xl:w-[60%]">
                        {techComponents.map((tech, index) => (
                            <div
                                key={index}
                                className="glass flex h-[50px] w-auto items-center justify-center gap-1 rounded-xl p-2 sm:h-[80px] sm:gap-2 sm:rounded-2xl sm:p-3 md:gap-3 md:rounded-3xl md:p-4 lg:h-[100px] lg:gap-4 lg:p-8"
                            >
                                <tech.Component
                                    width="20"
                                    height="26"
                                    className="h-[26] w-[20] sm:h-[40px] sm:w-[36px] md:h-[48px] md:w-[42px]"
                                />

                                <h4 className="text-sm font-semibold text-white sm:text-lg md:text-xl lg:text-3xl">
                                    {tech.name}
                                </h4>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Technology;

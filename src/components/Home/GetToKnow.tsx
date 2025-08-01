'use client';
import Image from 'next/image';
import { Button } from '../ui/button';
import ArrowRight from '../SVG/ArrowRight';
import Flower from '../SVG/Flower';
import { motion } from 'framer-motion';

const GetToKnow = () => {
    return (
        <section className="relative overflow-hidden bg-backPrimary py-6 pb-16 lg:py-14">
            <motion.div
                animate={{ rotate: 360 }} // Rotate full circle
                transition={{
                    duration: 5, // Adjust speed (e.g., 10 seconds for a full rotation)
                    repeat: Infinity, // Infinite repeat
                    ease: 'linear', // Ensures smooth constant speed rotation
                }}
                className="absolute bottom-10 left-5"
            >
                <Flower
                    width={160}
                    height={160}
                    fillOpacity={0.2}
                    gradientColor="#FF0000"
                />
            </motion.div>

            <div className="myContainer mx-auto flex flex-col-reverse items-center justify-between gap-10 lg:flex-row">
                {/* Left Side Image with Background */}
                <div className="relative mx-auto w-full max-w-xl pl-10 lg:w-1/2 lg:px-14">
                    <div className="absolute -bottom-8 left-0 h-3/4 w-3/4 rounded-xl bg-secondary lg:-bottom-14" />

                    <div className="relative h-[200px] w-full overflow-hidden rounded-3xl border-2 border-secondary shadow-lg sm:h-[300px] lg:h-[340px]">
                        <Image
                            src="/image/Know.png"
                            alt="Meeting Image"
                            fill
                            className="rounded-lg object-cover"
                        />
                    </div>
                </div>

                {/* Right Side Content */}
                <div className="w-full max-w-xl space-y-6 text-white lg:w-1/2 lg:py-10">
                    <h3 className="text-2xl font-bold lg:text-4xl">
                        Get to Know Your Project
                    </h3>

                    <p className="para !text-white">
                        Booking an Intro Meeting allows you to set up an initial
                        conversation to discuss objectives, explore potential
                        collaboration, and understand each other's expectations.
                        <br />
                        This meeting is a key opportunity to establish a
                        connection, outline goals, and determine the next steps
                        for working together
                    </p>

                    <p className="para !text-white">
                        Booking an Intro Meeting allows you to set up an initial
                        conversation to discuss objectives, explore potential
                        collaboration, and understand each other's expectations.
                    </p>
                    <Button variant="ts4uSecondary">
                        <ArrowRight /> Book a Meeting
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default GetToKnow;

import React from 'react';
import Image from 'next/image';
import Knife from '../SVG/Knife';
import { Button } from '../ui/button';
import ArrowRight from '../SVG/ArrowRight';
import Light from '../SVG/Light';
import Book from '../SVG/Book';
import '../../styles/Animator.css';
import Agency from '../SVG/Agency';

const AboutCompany = () => {
    return (
        <div
            className="relative z-10 overflow-hidden bg-backSecondary py-6 lg:py-14"
            id="about-us"
        >
            {/* Decorative Element */}
            <div className="absolute -bottom-1/2 left-0 z-10 max-w-full overflow-hidden">
                <Light className="object-contain" />
            </div>

            <div className="absolute right-0 top-20 overflow-hidden">
                <Book stroke="tertiary" opacity="0.1" />
            </div>

            <div className="absolute -right-2 bottom-0 hidden overflow-hidden md:bottom-20 md:right-20 lg:flex">
                <Image
                    src="/deco/Circle2.png"
                    alt="techserve4u Hero"
                    width={241}
                    height={241}
                    className="rotating-ring h-[241px] w-[241px] object-contain"
                />
            </div>

            {/* Main Content */}
            <div className="flex">
                <div className="myContainer z-20 flex flex-col-reverse justify-between gap-10 lg:flex-row">
                    <Button
                        variant="ts4uPrimary"
                        className="mx-auto flex lg:hidden"
                    >
                        <ArrowRight /> Book a Meeting
                    </Button>

                    <div className="flex w-full items-center justify-center lg:p-20">
                        <div className="relative">
                            <div className="relative z-30 h-[70vw] max-h-[472px] w-[55vw] max-w-[371px] rounded-[234px] border-2 border-secondary bg-white p-2 lg:border-4 lg:p-3">
                                <div className="relative h-full w-full overflow-hidden rounded-[248px]">
                                    <Image
                                        src="/about/c1.png"
                                        alt="techserve4u Hero"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>

                            {/* Overlapping Smaller Image 1 */}
                            <div className="absolute left-[-30%] top-[-22%] z-20">
                                <div className="relative -z-10 h-[40vw] max-h-[246px] w-[35vw] max-w-[211px] rounded-[248px] border-2 border-tertiary p-2 lg:border-4 lg:p-3">
                                    <div className="relative h-full w-full overflow-hidden rounded-[248px]">
                                        <Image
                                            src="/about/c2.png"
                                            alt="Smaller Image 3"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Overlapping Smaller Image 2 */}
                            <div className="absolute bottom-[-10%] left-[-25%] z-40">
                                <div className="relative -z-10 h-[35vw] max-h-[210px] w-[30vw] max-w-[180px] rounded-[248px] border-2 border-tertiary bg-white p-2 lg:border-4 lg:p-3">
                                    <div className="relative h-full w-full overflow-hidden rounded-[248px]">
                                        <Image
                                            src="/about/c3.png"
                                            alt="Smaller Image 1"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Overlapping Smaller Image 3 */}
                            <div className="absolute bottom-[-10%] right-[-25%] z-40">
                                <div className="relative -z-10 h-[35vw] max-h-[210px] w-[30vw] max-w-[180px] rounded-[248px] border-2 border-primary bg-white p-2 lg:border-4 lg:p-3">
                                    <div className="relative h-full w-full overflow-hidden rounded-[248px]">
                                        <Image
                                            src="/about/c4.png"
                                            alt="Smaller Image 2"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Overlapping Smaller Image 4 */}
                            <div className="absolute right-[-25%] top-[-25%] z-0 lg:right-[-30%] lg:top-[-100px]">
                                <div className="relative z-10 h-[25vw] max-h-[165px] w-[25vw] max-w-[165px]">
                                    <Agency primaryColor="#355BFB" />
                                </div>

                                {/* Overlapping Smaller Image 5 */}
                                <div className="absolute -right-[0%] top-[60%] h-[30vw] max-h-[180px] w-[15vw] max-w-[55px]">
                                    <Knife
                                        width="100"
                                        height="200"
                                        layoutMode="fill"
                                    />
                                </div>

                                {/* Overlapping Smaller Image 6 */}
                                <div className="absolute right-[100%] top-[-30%] h-[30vw] max-h-[180px] w-[15vw] max-w-[55px] -rotate-90 scale-y-[-1] transform">
                                    <Knife
                                        width="100"
                                        height="200"
                                        layoutMode="fill"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="space-y-4 pb-14 sm:pb-24 lg:space-y-6 lg:pb-2">
                        <p className="sectionName">About Company</p>

                        <h2 className="heading max-w-[650px]">
                            We Simplify Online Retail to Drive Business Growth
                        </h2>

                        <p className="para max-w-2xl lg:max-w-[1500px]">
                            Tech Serve4 U is the partner of choice for many of
                            the world’s leading enterprises, SMEs and technology
                            challengers. We help businesses elevate their value
                            through custom software development, product design,
                            QA and consultancy services
                        </p>

                        <div className="flex gap-6">
                            <div className="relative h-[44px] w-[44px]">
                                <Image
                                    src="/about/i4.png"
                                    alt="Larger Image"
                                    fill
                                    className="rounded-[248px] object-cover"
                                />
                            </div>
                            <div>
                                <h5 className="subHeading">Experience</h5>
                                <p className="subPara py-2">
                                    Our great team of more than 20 <br />{' '}
                                    software experts.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <div className="relative h-[44px] w-[44px]">
                                <Image
                                    src="/about/i3.png"
                                    alt="Larger Image"
                                    fill
                                    className="rounded-[248px] object-cover"
                                />
                            </div>
                            <div>
                                <h5 className="subHeading">Quick Support</h5>
                                <p className="subPara py-2">
                                    We’ll help you test bold new ideas <br />{' '}
                                    while sharing your.
                                </p>
                            </div>
                        </div>

                        <Button
                            variant="ts4uPrimary"
                            className="hidden lg:flex"
                        >
                            <ArrowRight /> Book a Meeting
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutCompany;

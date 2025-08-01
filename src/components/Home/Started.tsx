import Image from 'next/image';
import { Button } from '../ui/button';
import ArrowRight from '../SVG/ArrowRight';
import Light from '../SVG/Light';

const Started = () => {
    return (
        <section className="relative overflow-hidden bg-backSecondary py-8 lg:py-16">
            <div className="absolute -top-1/2 left-0 max-w-full overflow-hidden xl:-top-40">
                <Light className="object-contain" />
            </div>

            <div className="absolute -bottom-1/2 -right-1/3 hidden max-w-full scale-x-[-1] transform overflow-hidden md:flex">
                <Light />
            </div>

            <div className="myContainer">
                <div className="space-y-2 pb-6 text-center sm:pb-10 md:space-y-6">
                    <h3 className="heading mx-auto">Let’s Get Started</h3>

                    <p className="para mx-auto max-w-2xl">
                        Simple, easy to use interface. Import your media,
                        generate content, and post all connected social media.
                    </p>
                </div>

                <div className="flex flex-col items-center justify-between gap-10 lg:flex-row">
                    {/* Left Side Content */}
                    <div className="w-full space-y-6 lg:w-1/2">
                        <h3 className="max-w-[570px] text-2xl font-bold text-headText lg:text-4xl">
                            Book an Intro Meeting
                        </h3>
                        <p className="para max-w-2xl">
                            Booking an Intro Meeting allows you to set up an
                            initial conversation to discuss objectives, explore
                            potential collaboration, and understand each other's
                            expectations.
                            <br />
                            This meeting is a key opportunity to establish a
                            connection, outline goals, and determine the next
                            steps for working together.
                        </p>
                        <p className="para max-w-2xl">
                            Booking an Intro Meeting allows you to set up an
                            initial conversation to discuss objectives, explore
                            potential collaboration, and understand each other's
                            expectations.
                        </p>

                        <Button variant="ts4uPrimary">
                            <ArrowRight /> Book a Meeting
                        </Button>
                    </div>

                    {/* Right Side Images */}
                    <div className="flex w-full flex-col gap-8 md:flex-row lg:w-1/2">
                        <div className="relative h-[200px] w-full overflow-hidden rounded-lg pt-0 shadow-lg sm:h-[360px] md:mt-10">
                            <Image
                                src="/image/Started1.png"
                                alt="Calendar Image"
                                fill
                                className="rounded-lg object-cover"
                            />
                        </div>
                        <div className="relative h-[200px] w-full overflow-hidden rounded-lg shadow-lg sm:h-[360px]">
                            <Image
                                src="/image/Started2.png"
                                alt="Handshake Image"
                                fill
                                className="rounded-lg object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Started;

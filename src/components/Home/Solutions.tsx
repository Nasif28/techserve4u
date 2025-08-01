import Image from 'next/image';
import Hope from '../SVG/Hope';

const Solutions = () => {
    return (
        <section
            className="relative overflow-hidden bg-backPrimary py-6 lg:py-14"
            id="solution"
        >
            <div className="absolute right-2 top-10 lg:right-10">
                <Hope
                    width="70"
                    height="70"
                    className="h-[70px] w-[70px] lg:h-[160px] lg:w-[160px]"
                />
            </div>

            <div className="myContainer mx-auto flex flex-col items-center justify-between gap-10 xl:flex-row">
                {/* Left Side */}
                <div className="space-y-4 text-center xl:w-1/2 xl:space-y-8 xl:text-left">
                    <p className="sectionName mx-auto xl:mx-0">
                        Professional Solution
                    </p>

                    <h2 className="heading !text-white">
                        Our Powerful Solutions
                    </h2>
                    <p className="para mx-auto max-w-[670px] !text-white lg:mx-0">
                        Bank fund transfer refers to the process of moving money
                        from one bank account to another. This can be done
                        through various means, including online banking, mobile
                        banking apps, wire transfers.
                    </p>
                    <p className="para mx-auto max-w-[670px] !text-white lg:mx-0">
                        Bank fund transfer refers to the process of moving money
                        from one bank account to another.
                    </p>

                    {/* Circular Image */}
                    <div className="relative mx-auto h-[200px] w-[320px] flex-shrink-0 sm:h-[300px] sm:w-[500px] lg:h-[381px] lg:w-[618px] xl:mx-0">
                        <Image
                            src="/image/SolutionHero.png"
                            alt="Solution Image"
                            width={670}
                            height={500}
                            className="h-full w-full rounded-full border-4 border-tertiary object-cover md:border-8"
                        />
                    </div>
                </div>

                {/* Right Side - Cards */}
                <div className="max-w-3xl space-y-4 xl:w-1/2 xl:space-y-8">
                    {/* Card 1 */}
                    <div className="mr-10 rounded-3xl bg-backWhite p-4 text-headText shadow-lg sm:p-6 md:mr-40">
                        <div className="flex items-center space-x-2 lg:space-x-4">
                            <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-tertiary/10 p-1 lg:h-[50px] lg:w-[50px] lg:p-2">
                                <Image
                                    src="/icons/si1.png"
                                    alt="Icon 2"
                                    width={18}
                                    height={18}
                                    className="h-[18px] w-[18px] object-contain lg:h-[30px] lg:w-[30px]"
                                />
                            </div>
                            <h3 className="text-md font-semibold lg:text-xl">
                                Professional Services
                            </h3>
                        </div>
                        <p className="mt-4 text-xs font-semibold opacity-70 lg:text-base">
                            We provide expert professional services for
                            eCommerce businesses, including platform
                            development, customization, integration, and digital
                            marketing. Our tailored solutions help streamline
                            operations, enhance customer experiences, and drive
                            business growth.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="mx-5 rounded-3xl bg-backWhite p-4 text-headText shadow-lg sm:p-6 md:mx-20">
                        <div className="flex items-center space-x-2 lg:space-x-4">
                            <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-tertiary/10 p-1 lg:h-[50px] lg:w-[50px] lg:p-2">
                                <Image
                                    src="/icons/si2.png"
                                    alt="Icon 2"
                                    width={18}
                                    height={18}
                                    className="h-[18px] w-[18px] object-contain lg:h-[30px] lg:w-[30px]"
                                />
                            </div>
                            <h3 className="text-md font-semibold lg:text-xl">
                                QuickCart Solutions
                            </h3>
                        </div>
                        <p className="mt-4 text-xs font-semibold opacity-70 lg:text-base">
                            QuickCart Solutions offers fast, reliable, and
                            user-friendly eCommerce platforms designed to
                            simplify online shopping. We provide seamless
                            integration, secure payment processing, and
                            efficient cart management, helping businesses boost
                            conversions and enhance customer satisfaction.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="ml-10 rounded-3xl bg-backWhite p-4 text-headText shadow-lg sm:p-6 md:ml-40">
                        <div className="flex items-center space-x-2 lg:space-x-4">
                            <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-tertiary/10 p-1 lg:h-[50px] lg:w-[50px] lg:p-2">
                                <Image
                                    src="/icons/si1.png"
                                    alt="Icon 2"
                                    width={18}
                                    height={18}
                                    className="h-[18px] w-[18px] object-contain lg:h-[30px] lg:w-[30px]"
                                />
                            </div>
                            <h3 className="text-md font-semibold lg:text-xl">
                                E-Commerce Product Sale
                            </h3>
                        </div>
                        <p className="mt-4 text-xs font-semibold opacity-70 lg:text-base">
                            Our E-Commerce SaaS product delivers a scalable,
                            cloud-based platform that simplifies online store
                            management. With built-in features like product
                            listings, secure payments, analytics, and automation
                            tools, it empowers businesses to streamline
                            operations and improve customer experiences.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Solutions;

import Image from 'next/image';
import Link from 'next/link';
import Arrow from '../SVG/Arrow';

const Choose = () => {
    return (
        <section className="bg-backSecondary py-6 lg:py-14" id="choose">
            <div className="myContainer">
                <div className="mx-auto grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-10">
                    {/* Left Side Image */}
                    <div className="relative flex items-center justify-center">
                        <div className="relative h-[100%] min-h-[250px] w-full rounded-xl shadow-lg sm:min-h-[400px] md:min-h-[600px]">
                            <Image
                                src="/image/Choose.png"
                                alt="Customer holding box"
                                fill
                                className="rounded-xl object-cover"
                            />
                        </div>
                    </div>

                    {/* Right Side Text Content */}
                    <div className="space-y-6 rounded-xl bg-white p-6 shadow-lg dark:bg-slate-800 md:p-14">
                        <h3 className="heading">Why Choose Us</h3>

                        <p className="text-md pb-2 text-headText lg:text-xl">
                            Choose us for eCommerce for quality products, fast
                            shipping, and reliable service
                        </p>

                        <div className="space-y-5 md:pl-10">
                            <div className="space-y-1 sm:space-y-3">
                                <h4 className="subHeading">
                                    Unrivaled Quality
                                </h4>
                                <p className="subPara">
                                    Unrivaled quality means our products are
                                    made to the highest standards, offering
                                    superior durability, performance, and value
                                    compared to competitors
                                </p>
                            </div>

                            <div className="space-y-1 sm:space-y-3">
                                <h4 className="subHeading">
                                    Unmatched Variety
                                </h4>
                                <p className="subPara">
                                    Unmatched variety means we offer a wide
                                    range of products, giving customers more
                                    options to find exactly what they need.
                                </p>
                            </div>

                            <div className="space-y-1 sm:space-y-3">
                                <h4 className="subHeading">Sustainability</h4>
                                <p className="subPara">
                                    Sustainability refers to practices that
                                    protect the environment by using resources
                                    responsibly, reducing waste, and supporting
                                    long-term ecological balance.
                                </p>
                            </div>

                            <div className="space-y-1 sm:space-y-3">
                                <h4 className="subHeading">
                                    Legacy Of Excellence
                                </h4>
                                <p className="subPara">
                                    A legacy of excellence means a long-standing
                                    commitment to delivering superior quality,
                                    service, and performance over time, earning
                                    trust and recognition.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section for Additional Cards */}
                <div className="mx-auto mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="group flex h-full flex-col justify-between space-y-4 rounded-xl bg-tertiary/15 p-8 shadow-lg hover:bg-tertiary hover:text-white sm:p-10">
                        <div>
                            <h2 className="heading group-hover:text-white">
                                Innovative <br /> Design
                            </h2>

                            <p className="para py-4 group-hover:text-white">
                                Innovative design focuses on creating new,
                                creative, and practical solutions that enhance
                                functionality and appeal, setting products apart
                                from the competition.
                            </p>
                        </div>
                        <div className="mt-auto">
                            <Link
                                href=""
                                className="flex items-center space-x-2 font-bold text-tertiary group-hover:text-white"
                            >
                                <span>See More</span>
                                <Arrow />
                            </Link>
                        </div>
                    </div>

                    <div className="group flex h-full flex-col justify-between space-y-4 rounded-xl bg-tertiary/15 p-8 shadow-lg hover:bg-tertiary hover:text-white sm:p-10">
                        <div>
                            <h2 className="heading group-hover:text-white">
                                Advanced <br /> Technology
                            </h2>

                            <p className="para py-4 group-hover:text-white">
                                Advanced technology refers to cutting-edge tools
                                and innovations that improve efficiency,
                                performance, and user experience in products or
                                services.
                            </p>
                        </div>
                        <div className="mt-auto">
                            <Link
                                href=""
                                className="flex items-center space-x-2 font-bold text-tertiary group-hover:text-white"
                            >
                                <span>See More</span>
                                <Arrow />
                            </Link>
                        </div>
                    </div>

                    <div className="group flex h-full flex-col justify-between space-y-4 rounded-xl bg-tertiary/15 p-8 shadow-lg hover:bg-tertiary hover:text-white sm:p-10">
                        <div>
                            <h2 className="heading group-hover:text-white">
                                Exceptional <br /> Quality
                            </h2>

                            <p className="para py-4 group-hover:text-white">
                                Exceptional quality means products are made to
                                the highest standards, offering superior
                                performance, durability, and reliability
                            </p>
                        </div>
                        <div className="mt-auto">
                            <Link
                                href=""
                                className="flex items-center space-x-2 font-bold text-tertiary group-hover:text-white"
                            >
                                <span>See More</span>
                                <Arrow />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Choose;

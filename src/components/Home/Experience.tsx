import React from 'react';
import Car from '../SVG/Car';
import Archive from '../SVG/Archive';
import Discount from '../SVG/Discount';
import Money from '../SVG/Money';

const Experience = () => {
    return (
        <section className="bg-backSecondary py-6 lg:py-14">
            <div className="myContainer">
                <h2 className="heading mx-auto max-w-[650px] text-center">
                    We Provide Best Customer Experiences
                </h2>

                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
                    {/* Card 1 */}
                    <div className="buttonHover rounded-lg bg-bgPink/30 p-6 shadow-md sm:p-8">
                        <div className="max-w-min rounded-full bg-bgPink p-3">
                            <Money className="h-[20px] w-[20px] sm:h-[30px] sm:w-[30px]" />
                        </div>
                        <h3 className="subHeading mt-4">Original Products</h3>
                        <p className="subPara mt-2">
                            Original products are unique, authentic items made
                            by a brand, not copies or imitations
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="rounded-lg bg-bgSky/30 p-6 shadow-md sm:p-8">
                        <div className="max-w-min rounded-full bg-bgSky p-3">
                            <Discount className="h-[20px] w-[20px] sm:h-[30px] sm:w-[30px]" />
                        </div>
                        <h3 className="subHeading mt-4">
                            Satisfaction Guarantee
                        </h3>
                        <p className="subPara mt-2">
                            A satisfaction guarantee promises a refund or
                            replacement if a customer is not happy with a
                            product
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="rounded-lg bg-bgPurple/30 p-6 shadow-md sm:p-8">
                        <div className="max-w-min rounded-full bg-bgPurple p-3">
                            <Archive className="h-[20px] w-[20px] sm:h-[30px] sm:w-[30px]" />
                        </div>
                        <h3 className="subHeading mt-4">New Arrival Product</h3>
                        <p className="subPara mt-2">
                            New arrival products every day offer fresh items to
                            customers daily
                        </p>
                    </div>

                    {/* Card 4 */}
                    <div className="rounded-lg bg-bgPest/30 p-6 shadow-md sm:p-8">
                        <div className="max-w-min rounded-full bg-bgPest p-3">
                            <Car className="h-[20px] w-[20px] sm:h-[30px] sm:w-[30px]" />
                        </div>
                        <h3 className="subHeading mt-4">
                            Fast & Free Shipping
                        </h3>
                        <p className="subPara mt-2">
                            Fast & free shipping means quick delivery of
                            products without any shipping fees savings for
                            customers
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;

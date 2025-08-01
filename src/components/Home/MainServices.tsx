'use client';
import React from 'react';
import Wave from '../SVG/Wave';
import { motion, useAnimation } from 'framer-motion';
import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

const MainServices = () => {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        triggerOnce: false, // Runs the animation every time it comes into view
        threshold: 0.1, // Percentage of the div visible to trigger the animation
    });

    useEffect(() => {
        if (inView) {
            controls.start({
                scale: 1,
                opacity: 1,
                transition: { duration: 0.5, ease: 'easeOut' },
            });
        } else {
            controls.start({
                scale: 0.8,
                opacity: 0,
                transition: { duration: 0.5, ease: 'easeOut' },
            });
        }
    }, [controls, inView]);
    return (
        <section className="relative bg-backPrimary py-6 lg:py-14">
            {/* Decorative Element */}
            <div className="absolute left-0 top-1/2 w-full -translate-y-1/2">
                <Wave width="100%" height="100%" />
            </div>

            {/* Main Content */}
            <motion.div
                ref={ref}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={controls}
                className="myContainer mx-auto text-center"
            >
                <h2 className="heading mx-auto !text-white">
                    Our Main Services
                </h2>

                <div className="mx-auto grid grid-cols-1 gap-4 pt-10 md:gap-8 lg:grid-cols-2">
                    <motion.div className="glass p-5 text-center md:p-10">
                        <h3 className="mx-auto text-xl font-semibold text-white sm:text-2xl lg:text-4xl">
                            Single Vendor E-Commerce
                        </h3>

                        <p className="sm:text-md mx-auto my-4 max-w-2xl text-sm font-light text-white opacity-90 sm:my-6 lg:mx-0 lg:text-lg">
                            Own E-Commerce refers to creating and managing your
                            own online store where you have complete control
                            over every aspect of the business. As the sole
                            owner, you manage the products, branding, customer
                            experience, pricing, and operations.
                        </p>

                        <div className="flex flex-wrap content-center justify-center gap-2 sm:gap-3">
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                AI Product Recommendations
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                Prebuilt Websites
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                Mobile Responsiveness
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                Customer Management
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                Product Management
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                Order Management
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                Theming Option
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                App Development
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                E-commerce Saas Product
                            </span>
                        </div>
                    </motion.div>

                    {/* Multi Vendor E-Commerce */}
                    <motion.div className="glass p-5 text-center md:p-10">
                        <h3 className="mx-auto text-xl font-semibold text-white sm:text-2xl lg:text-4xl">
                            Multi Vendor E-Commerce
                        </h3>

                        <p className="sm:text-md mx-auto my-4 max-w-2xl text-sm font-light text-white/90 sm:my-6 lg:mx-0 lg:text-lg">
                            Multi-vendor E-Commerce allows multiple sellers to
                            list products on a shared platform, with the owner
                            managing the site and earning commissions. Sellers
                            reach more buyers, and customers get a variety of
                            options in one place
                        </p>

                        <div className="flex flex-wrap content-center justify-center gap-2 sm:gap-3">
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                AI-powered Product Recommendations
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                Commission & Payment Management
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                Prebuilt Websites
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                Order Management
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                Product Listing Management
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                Theming Option
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                App Development
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                                Vendor Dashboard
                            </span>
                        </div>
                    </motion.div>
                </div>

                {/* AI-powered Services */}
                <motion.div className="glass mt-4 flex flex-col p-10 text-center md:mt-8 lg:flex-row lg:gap-20">
                    <div className="lg:text-start">
                        <h3 className="mx-auto text-xl font-semibold text-white sm:text-2xl lg:text-4xl">
                            AI-powered Services
                        </h3>

                        <p className="sm:text-md mx-auto my-4 max-w-2xl text-sm font-light text-white/90 sm:my-6 lg:mx-0 lg:max-w-full lg:text-lg">
                            AI-powered services automate tasks, personalize user
                            experiences, and provide insights for boosting
                            efficiency in eCommerce platforms.
                        </p>
                    </div>

                    <div className="flex flex-wrap content-center justify-center gap-2 sm:gap-3">
                        <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                            Personalized Product Recommendations
                        </span>
                        <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                            Dynamic Pricing
                        </span>
                        <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                            AI Fit Assistant: Personalized size
                        </span>
                        <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                            Advanced Search
                        </span>
                        <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                            Personalized Marketing
                        </span>
                        <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                            Advanced Search & Visual Search
                        </span>
                        <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                            Inventory Management
                        </span>
                        <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                            Personalized Marketing
                        </span>
                        <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-[10px] text-white sm:px-4 sm:py-2 sm:text-sm">
                            Sales Forecasting
                        </span>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default MainServices;

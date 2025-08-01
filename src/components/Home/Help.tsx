import faq from '@/api/data/faq.json';
import Image from 'next/image';
import '../styles/Help.css';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '../ui/accordion';
import { Button } from '../ui/button';
import ArrowRight from '../SVG/ArrowRight';
import FlowerOp from '../SVG/FlowerOp';
import StarDot from '../SVG/StarDot';

const Help = () => {
    return (
        <section className="relative overflow-hidden py-8 lg:py-16" id="faq">
            <div className="absolute right-5 top-6 sm:right-10 sm:top-20">
                <FlowerOp
                    width={300}
                    height={300}
                    className="h-20 w-20 sm:h-72 sm:w-72"
                />
            </div>
            <div className="absolute left-5 top-10 sm:left-10 sm:top-20">
                <StarDot fillColor="blue" />
            </div>

            <div className="myContainer mx-auto flex flex-col-reverse justify-between gap-5 sm:gap-20 lg:flex-row">
                {/* Accordion Section */}
                <div className="w-full space-y-4 lg:w-[55%]">
                    <Accordion
                        type="single"
                        collapsible
                        className="w-full"
                        defaultValue="item-1"
                    >
                        {faq.map((item, index) => (
                            <AccordionItem
                                key={item.id}
                                value={item.id}
                                className="rounded-lg p-3 text-xl sm:p-5"
                            >
                                <AccordionTrigger className="flex items-start py-4 font-medium sm:text-xl">
                                    <span className="flex justify-start">
                                        <span className="pr-2 text-xl sm:pr-8 sm:!text-2xl">
                                            {item.no}
                                        </span>
                                        <span className="text-md text-left sm:text-xl">
                                            {item.question}
                                        </span>
                                    </span>
                                </AccordionTrigger>
                                <AccordionContent className="max-w-2xl pl-9 text-xs font-light sm:pl-16 sm:text-sm">
                                    {item.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>

                {/* Right Side Content */}
                <div className="flex w-full flex-col items-center space-y-5 text-center lg:w-[45%] lg:items-start lg:text-left">
                    <div className="h-[250px] w-[250px] rounded-full bg-[#8c7af1]/20">
                        <Image
                            src="/image/Help.png"
                            alt="Help Image"
                            height={250}
                            width={250}
                            className="object-contain"
                        />
                    </div>
                    {/* <div className="con">
                        <div className="box">
                            <div className="circle">
                                <Image
                                    src="/image/HelpHero.png"
                                    alt="Help Image"
                                    fill
                                />
                            </div>
                            <Image
                                src="/image/HelpHero.png"
                                alt="Help Image"
                                fill
                            />
                        </div>
                    </div> */}
                    <h3 className="heading">Need More Help?</h3>
                    <p className="para max-w-2xl">
                        We're here to help! Whether you're facing a challenge or
                        have a quick question, explore our Help Center for
                        detailed guides, tutorials, and FAQs to assist you along
                        the way.
                    </p>
                    <p className="para max-w-2xl">
                        If you need more personalized assistance, feel free to
                        reach out — our team is dedicated to ensuring your
                        experience is smooth and successful!
                    </p>
                    <Button variant="ts4uPrimary">
                        <ArrowRight /> Book a Meeting
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Help;

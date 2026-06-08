"use client";

import Image from "next/image";
import Badge from "../ui/Badge";

const tabs = [
    {
        id: "about",
        title: "About us",
        image:"/images/1200x600/1.jpg",
        content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae quas fugiat dolores. Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae quas fugiat dolores."
    },
    {
        id: "vision",
        title: "Our vision",
        image:"/images/1200x600/2.jpg",
        content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae quas fugiat dolores. Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae quas fugiat dolores."
    },
    {
        id: "mission",
        title: "Our mission",
        image:"/images/1200x600/3.jpg",
        content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae quas fugiat dolores. Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae quas fugiat dolores."
    }
];

export default function TabbedContentAbout() {
    return (
        <section className="relative">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
                 <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight mb-9 lg:mb-12">
                            Why Choose us?
                        </h2>
                      <ul className="nav nav-tabs flex flex-wrap w-full justify-center gap-3 mb-6" role="tablist">
                            {tabs.map((item, index) => (
                                <li key={item.id} role="presentation">
                                    <button className={`nav-link flex items-center cursor-pointer gap-3 px-4 py-2 rounded-lg transition-all ${index === 0 ? "active" : ""
                                        }`}
                                        id={`${item.id}-tab`}
                                        data-bs-toggle="tab"
                                        data-bs-target={`#${item.id}`}
                                        type="button"
                                        role="tab"
                                        aria-controls={item.id}
                                        aria-selected={index === 0 ? "true" : "false"}>
                                        {item.title}
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <div className="tab-content">
                            {tabs.map((item, index) => (
                                <div key={item.id}
                                    className={`tab-pane fade ${index === 0 ? "show active" : ""}`}
                                    id={item.id} role="tabpanel" aria-labelledby={`${item.id}-tab`}>
                                    <div className="w-full rounded-2xl h-[300px] mb-9 relative">
                                        <Image src={item.image}
                                         alt={item.title}
                                           fill
                                           sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 100vw"
                                            className="object-cover object-top rounded-2xl"/>
                                    </div>
                                    <p className="text-lg max-w-xl mx-auto leading-relaxed">{item.content}</p>
                                </div>
                            ))}
                        </div>
                      </div>
            </div>
        </section>
    );
}
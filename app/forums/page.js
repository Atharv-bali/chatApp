import React from 'react'
import Image from 'next/image';
import { Button } from "@/components/ui/button"
import Link from 'next/link';

const topics = [
    {
        text: "Python",
        img: "/python.png",
        desc: "Everything about Python",
        slug: "discuss-python-new"
    },
    {
        text: "JavaScript",
        img: "/javascript.png",
        desc: "All about JavaScript and web development",
        slug: "discuss-js-new"
    },
    {
        text: "React",
        img: "/react.png",
        desc: "Build interactive UIs with React",
        slug: "discuss-React-new"
    },
    {
        text: "Node.js",
        img: "/nodejs.png",
        desc: "Server-side development with Node.js",
        slug: "discuss-node-new"
    },
    {
        text: "Machine Learning",
        img: "/ml.png",
        desc: "Explore ML concepts and projects",
        slug: "discuss-ml-new"
    },
    {
        text: "Data Science",
        img: "/datascience.png",
        desc: "Analyze data and extract insights",
        slug: "discuss-data_science-new"
    }
];


const page = () => {
    return (
        // <div className=' mx-auto my-28'>
        //     <h1 className='text-2xl text-center font-bold'>Discussion forums</h1>
        //     <div className='flex flex-wrap justify-center'>
        //         {topics.map((topic) => {
        //             return <div key={topic.img} className='shadow-lg bg-slate-500 flex flex-col justify-center items-center w-1/4 m-4 py-6'>
        //                 <Image src={topic.img} width={34} height={34} />
        //                 <h1>{topic.text}</h1>
        //                 <p>{topic.desc}</p>
        //             </div>
        //         })}
        //     </div>
        // </div>
        <div className="mx-auto my-28 max-w-6xl px-4">
            <h1 className="text-3xl md:text-4xl text-center font-bold mb-12 text-white">Discussion Forums</h1>

            <div className="flex flex-wrap justify-center">
                {topics.map((topic) => (
                    <div
                        key={topic.img}
                        className="bg-gray-800 text-white rounded-xl shadow-xl flex flex-col items-center justify-center w-64 m-4 p-6 transition-transform transform hover:-translate-y-2 hover:shadow-2xl"
                    >
                        <div className="bg-gray-700 p-4 rounded-full mb-4">
                            <Image src={topic.img} width={48} height={48} alt={topic.text} />
                        </div>
                        <h2 className="text-xl font-semibold mb-2 text-center">{topic.text}</h2>
                        <p className="text-gray-300 text-center mb-4">{topic.desc}</p>
                        <Link href={`/forum/${topic.slug}`} >
                            <Button className="bg-gradient-to-r from-blue-500 to-purple-500 font-semibold hover:from-purple-500 hover:to-blue-500 hover:scale-105 transition-transform duration-300">
                                Discuss Now
                            </Button>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default page

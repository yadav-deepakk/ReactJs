import { ChevronsLeft, ChevronsRight } from "lucide-react";
import { useState } from "react";

const Slider = () => {

  const [ activeIndex, setActiveIndex ] = useState(0)

  const reviews = [
    { img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.freepik.com%2Fpremium-vector%2Fcute-woman-avatar-profile-vector-illustration_1058532-14592.jpg&f=1&nofb=1&ipt=2439394bb3706baf9a5ad8d35c252c457123ba3100f34842a5a7fc095c35f16f", name: "susan smith", occ: "web developer", text: "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry"},
    { img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.freepik.com%2Fpremium-photo%2Fvector-avatar-profile-icon_837074-8917.jpg&f=1&nofb=1&ipt=03bb7cd247489e2dc9cded2ecc02956ab1e8ed8033730235f5e8777f632e9b2e", name: "john smigha", occ: "backend developer", text: "Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub deep v vice franzen hell of brooklyn twee enamel pin fashion axe.photo booth jean shorts artisan narwhal.",},
    { img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.freepik.com%2Fpremium-vector%2Fman-avatar-profile-picture-isolated-background-avatar-profile-picture-man_1293239-4841.jpg&f=1&nofb=1&ipt=f26fb54b90d9ebd666ee1d155326e89d274832c5c975f1d1735b79fb7e2e7d2d", name: "smith patel", occ: "java developer", text: "Sriracha literally flexitarian irony, vape marfa unicorn. Glossier tattooed 8-bit, fixie waistcoat offal activated charcoal slow-carb marfa hell of pabst raclette post-ironic jianbing swag.",},
    { img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.freepik.com%2Ffree-photo%2Fandrogynous-avatar-non-binary-queer-person_23-2151100270.jpg&f=1&nofb=1&ipt=a09a2185cd57f2875977d1046236d4036f505bf41b94566a0c625277c6084db7", name: "jemmie shah", occ: "mern stack developer", text: "Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic.",},
    { img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.UirWc-_agU3sLXPag8vCUQHaHa%3Fpid%3DApi&f=1&ipt=69cfe41f362431f84238cb0d3cd3cd9e45ac825986f7d55a45f97e9dff437f80", name: "allen turing", occ: "java developer", text: "Thomas bulb put a bird on it heinsburg, marfa pok pok helery fashion axe cray shutdownw venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic.",},
  ];

  const handleSlide = (direction) => {
    let newIndex = 0; 
    if(direction === "l") newIndex = activeIndex === 0 ? reviews.length -1 : activeIndex -1;  
    if(direction === "r") newIndex = activeIndex === reviews.length -1 ? 0 : activeIndex +1;  
    setActiveIndex(newIndex)
  }

  return (
    <div className="w-full min-h-screen bg-pink-50 flex items-center">
      <div className="flex flex-row w-190 items-center mx-auto ">
        <button onClick={()=>handleSlide("l")} className="rounded-full order-1 bg-slate-400 p-1.5 shadow active:scale-90 active:bg-slate-500 transition duration-200">
          <ChevronsLeft className="w-8 h-8 text-2xl text-white" />
        </button>
        <button onClick={()=>handleSlide("r")} className="rounded-full order-3 bg-slate-400 p-1.5 shadow active:scale-90 active:bg-slate-500 transition duration-200">
          <ChevronsRight className="w-8 h-8 text-2xl text-white" />
        </button>
        <div className="relative order-2 mx-auto w-160 h-126 bg-slate-50 rounded-lg shadow overflow-hidden">
          
          {
            reviews.map((review,index)=>(
              <div key={index} className="absolute w-full h-full flex flex-col items-center justify-center bg-teal-50 px-5 transition duration-300"
                style={{transform: `translateX(${(index - activeIndex) * 100 }%)`}}>
                <img src={review.img} className="w-36 h-36 border-4 border-teal-200 shadow-lg rounded-full" alt="" />
                <h1 className="mt-4 uppercase text-2xl font-semibold">{review.name}</h1>
                <p className="mt-2 uppercase font-bold text-sm text-teal-600">{review.occ}</p>
                <p className="mt-2 text-sm text-slate-500 text-justify">{review.text}</p>
              </div>
            ))
          }

          <div className="w-full absolute bottom-2 flex items-center justify-center gap-1">
            {Array(reviews.length).fill(0).map((item,index)=>(
              <div 
                key={index} 
                className={`w-3 h-3 bg-slate-200 rounded-full cursor-pointer ${index === activeIndex && "border-2 border-teal-400"}`}
                onClick={()=>setActiveIndex(index)}
              ></div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Slider
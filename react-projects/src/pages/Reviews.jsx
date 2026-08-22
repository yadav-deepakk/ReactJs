import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

const Reviews = () => {
  const reviews = [
    { img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.freepik.com%2Fpremium-vector%2Fcute-woman-avatar-profile-vector-illustration_1058532-14592.jpg&f=1&nofb=1&ipt=2439394bb3706baf9a5ad8d35c252c457123ba3100f34842a5a7fc095c35f16f", name: "susan smith", occ: "web developer", text: "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry"},
    { img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.freepik.com%2Fpremium-photo%2Fvector-avatar-profile-icon_837074-8917.jpg&f=1&nofb=1&ipt=03bb7cd247489e2dc9cded2ecc02956ab1e8ed8033730235f5e8777f632e9b2e", name: "john smigha", occ: "backend developer", text: "Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub deep v vice franzen hell of brooklyn twee enamel pin fashion axe.photo booth jean shorts artisan narwhal.",},
    { img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.freepik.com%2Fpremium-vector%2Fman-avatar-profile-picture-isolated-background-avatar-profile-picture-man_1293239-4841.jpg&f=1&nofb=1&ipt=f26fb54b90d9ebd666ee1d155326e89d274832c5c975f1d1735b79fb7e2e7d2d", name: "smith patel", occ: "java developer", text: "Sriracha literally flexitarian irony, vape marfa unicorn. Glossier tattooed 8-bit, fixie waistcoat offal activated charcoal slow-carb marfa hell of pabst raclette post-ironic jianbing swag.",},
    { img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.freepik.com%2Ffree-photo%2Fandrogynous-avatar-non-binary-queer-person_23-2151100270.jpg&f=1&nofb=1&ipt=a09a2185cd57f2875977d1046236d4036f505bf41b94566a0c625277c6084db7", name: "jemmie shah", occ: "mern stack developer", text: "Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic.",},
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleIndexChange = (index, direction) => {
    if (direction === "left") index = index === 0 ? reviews.length - 1 : index - 1;
    if (direction === "right") index = index === reviews.length - 1 ? 0 : index + 1;
    setActiveIndex(index);
  };

  const generateAndSetRandomIndex = () => {
    const randomIndex = Math.floor(Math.random() * reviews.length);
    setActiveIndex(randomIndex);
  };

  const activeReview = reviews[activeIndex];

  return (
    <div className="w-full min-h-screen bg-amber-50 flex flex-col items-center justify-center">
      {/* card */}
      <div className="w-4/12 h-fit bg-red-50 shadow-lg px-4 py-8 flex flex-col items-center justify-center">
        {/* header */}
        <div>
          <div className="w-40 h-40 bg-indigo-400 rounded-full relative">
            <img className="rounded-full -translate-x-2 translate-y-2 bg-white" src={activeReview.img} alt={activeReview.name} />
            <div className="absolute top-0 left-0 border-2 border-indigo-800 bg-indigo-600 rounded-full p-2">
              <Quote className="w-8 h-8 text-white rounded-full"/>
            </div>
          </div>
        </div>

        {/* body */}
        <div className="mt-2 w-full flex flex-col items-center justify-center">
          <h2 className="text-2xl text-slate-600 uppercase">{activeReview.name}</h2>
          <p className="text-base text-indigo-500 capitalize font-semibold">{activeReview.occ}</p>
          <p className="text-justify mt-2 text-slate-600">{activeReview.text}</p>
        </div>

        {/* footer */}
        <div className="mt-2 w-full space-x-2 flex flex-col items-center justify-center">
          <div className="flex gap-4">
            <button onClick={() => handleIndexChange(activeIndex, "left")}>
              <ChevronLeft className="w-8 h-8 text-indigo-500 hover:shadow active:scale-99 rounded-sm" />
            </button>

            <button onClick={() => handleIndexChange(activeIndex, "right")}>
              <ChevronRight className="w-8 h-8 text-indigo-500 hover:shadow active:scale-99 rounded-sm" />
            </button>
          </div>

          <button className="mt-2 px-4 py-1 capitalize bg-indigo-500 text-white/90 font-semibold hover:shadow-lg active:scale-98 rounded-xl" onClick={generateAndSetRandomIndex}>
            surprise
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
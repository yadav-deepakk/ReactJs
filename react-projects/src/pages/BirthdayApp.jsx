import { useState } from "react";

const BirthdayApp = () => {
  
  let birthdaysPeople = [
    {img:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2Foriginals%2Fa7%2F8c%2Feb%2Fa78ceb29c87f39161e7d78825bb17186.jpg%3Fnii%3Dt&f=1&nofb=1&ipt=d2f95127269d393a88e1f83de588b873baad467710c9d84988512fc008e9ca3e", name:"Alvina smith", birthday:"21 years"}, 
    {img:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.freepik.com%2Fpremium-photo%2Fhappy-man-ai-generated-portrait-user-profile_1119669-1.jpg%3Fw%3D2000&f=1&nofb=1&ipt=ebb560d11259d6460783948a4123a14e621aeeb8331335bb7029ec91d7a3f19e", name:"ross trailor", birthday:"29 years"}, 
    {img:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpub-static.fotor.com%2Fassets%2Ftext_to_image%2Fdemos%2Fai-face%2F6.png&f=1&nofb=1&ipt=eae6d080b234fbbfe93e5d4a5498a324e39f81af0ea60eb895f0fae80fdfbdaa", name:"sandiee sandper", birthday:"22 years"}, 
    {img:"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fstatic.vecteezy.com%2Fsystem%2Fresources%2Fpreviews%2F011%2F134%2F701%2Flarge_2x%2Fhappy-smiling-young-handsome-asian-man-face-on-white-background-photo.jpg&f=1&nofb=1&ipt=89e75e7739373d33e5a819f9e45a44360fbf5e5bd46c28016baa639c17bad6c9", name:"albert alphonse", birthday:"30 years"}, 
  ]
  const [list, setList]  = useState(birthdaysPeople); 


  const clearAll = () => {
    setList([]);  
  }
  
  return (
    <div className="w-full min-h-screen bg-pink-50 flex flex-col items-center justify-center">
      <div className="py-12 px-8 w-full lg:w-4/12 bg-slate-50 min-h-12 h-fit shadow-lg">
        <div className="text-slate-500 tracking-wider text-4xl mb-6">{list.length} Birthdays today</div>
        {
          list.map((people, index) => (
            <div key={index} className="my-4 flex gap-5 border-b border-b-slate-50">
              <img className="h-16 w-16 border-2 border-slate-200 rounded-full shadow-xl" src={people.img} alt={people.name} />
              <div>
                <p className="text-xl capitalize font-semibold text-slate-600 tracking-wider">
                  {people.name}
                </p>
                <p>{people.birthday}</p>
              </div>
            </div>
          ))
        }
        <input type="button" value={"CLEAR ALL"} 
          onClick={clearAll}
          className="w-full py-2 text-center uppercase font-semibold tracking-wider bg-pink-500 text-slate-50 rounded-sm mt-8"
        />
      </div>
    </div>
  )
}

export default BirthdayApp

import Image from "next/image";
import Section from "./components/Section";
import ScrollButton from "./components/ScrollButton";

const Sections = () => {
  const sectionsInfo = [
    {
      title: "Our Specialties",
      text: "Discover our chef’s specialties, crafted with care and inspired by global and local cuisine. From sizzling grills to fresh salads and decadent desserts, each dish is designed to delight your senses",
      imgName: "dumm4.jpg"
    },
    {
      title: "Our Identity",
      text: "Led by Chef Bob, our team brings creativity and culinary expertise to your plate. With years of experience and a love for fresh ingredients, our chef creates dishes that turn every meal into a memorable experience.",
      imgName: "dumm5.jpg"
    },
  ]

  return (
    <div>
      {sectionsInfo.map((section, index) => 
        <div className="-mt-32" key={index}>
          <div className="flex items-center">
            <div className="bg-neutral-400 mt-24 mb-4 w-full h-[1px]"></div>
              <span className="top-10 relative px-[15px] py-[6px] border border-neutral-400 rounded-full font-light text-center">{index+1}</span>
            <div className="bg-neutral-400 mt-24 mb-4 w-full h-[1px]"></div>
          </div>

          <Section>
            <div className="flex large:flex-row flex-col justify-center items-center gap-x-12 gap-y-10 mx-auto -mt-10 mb-32 large:mb-10 sm:px-5 w-[80%] h-[500px] large:h-[400px]">
              <div className="flex flex-col items-start">
                <h3 className="mb-8 py- w-full text-3xl text-center large:text-start">
                  {section.title}
                </h3>

                <p className="text-lg">
                  {section.text}
                </p>
              </div>

              <Image src={`/images/${section.imgName}`} className="shadow-xl rounded-2xl h-[250px]" width={400} height={67} alt="Specialty Photo" />
            </div>
          </Section>
        </div>
      )}
    </div>
  );
};

export default function Home() {
  return (
    <div>
      

      <div className="flex flex-col justify-center items-center w-full">
        <Image className="shadow-lg mb-32 w-[60%] min-w-[350px] max-w-[600px]" src={'/images/dumm2.jpeg'} width={600} height={667} alt="Minimal Photo" />
        
        <Sections />
      </div>

      <ScrollButton />
    </div>
  );
}

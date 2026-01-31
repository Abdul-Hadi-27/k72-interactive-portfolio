import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] pt-5 text-center">
      <div className="text-[9.5vw] flex items-center justify-center  leading-[8vw] uppercase ">L'étincelle</div>
      <div className="text-[9.5vw] flex items-start  justify-center uppercase leading-[8vw]">
        qui{" "}
        <div className="h-[7vw] w-[16vw]  overflow-hidden  rounded-full  -mt-2 ">
          <Video />
        </div>
        génère
      </div>
      <div className="text-[9.5vw] uppercase leading-[8vw] flex items-center justify-center">la créativité</div>
    </div>
  );
};

export default HomeHeroText;

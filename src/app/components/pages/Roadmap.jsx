import React from "react";
import Heading from "../comman/Heading";
import Image from "next/image";
import Pragraph from "../comman/Pragraph";
import { phasesData, roadmapData } from "../helper/Helper";

function Roadmap() {
  return (
    <>
      <div className="bg-[linear-gradient(50deg,#1A162E_45%,#2418508c_50%,#1A162E_60%)] xl:py-30 lg:py-20 md:py-15 py-10">
        <div className="max-w-[1284px] xl:px-10 lg:px-8 md:px-6 px-4 mx-auto">
          <div className="flex flex-col lg:gap-[75px] md:gap-[50px] gap-[40px]">
            <div className="flex flex-col gap-2">
              <Heading className={"text-center"} title={"Roadmap"} />
              <div>
                <Image
                  className="xl:max-w-[264px] lg:max-w-[240px]  md:max-w-[210px] max-w-[180px]  mx-auto"
                  src={"/assets/svg/line.svg"}
                  alt="line"
                  width={264}
                  height={3}
                />
              </div>
            </div>
            <div className="max-[900px]:hidden">
              <div className="relative">
                {/* Center vertical line */}
                <div className="absolute left-1/2 transform -translate-x-1 w-1 bg-[#4C496D] h-[100%] z-0 max-[900px]:left-0" />

                <div className="relative z-10">
                  {phasesData.map((phase, idx) => {
                    const isLeft = idx % 2 === 0;

                    return (
                      <div
                        key={idx}
                        className="flex items-center relative max-[900px]:flex-col-reverse w-full"
                      >
                        {/* Left Box */}
                        <div className="min-[900px]:w-[50%] xl:pr-10 lg:pr-6 z-10">
                          {isLeft && (
                            <div
                              className="bg-[url('/assets/png/bg-image.png')] relative min-[900px]:max-w-[510px] z-20 text-white lg:py-[40px] md:py-[30px] py-[25px] lg:px-[40px_30px] md:px-[30px_20px] px-[25px_10px] flex flex-col gap-2"
                              style={{ backgroundSize: "100% 100%" }}
                            >
                              <h3 className="lg:text-[25px] md:text-xl text-lg  font-bold leading-[150%] text-white ff-Alegreya-Sans">
                                {phase.title}
                              </h3>
                              <ul className="text-sm space-y-1">
                                {phase.points.map((pt, i) => (
                                  <li
                                    key={i}
                                    className="text-[#9E9AB4] lg:text-lg md:text-base text-sm leading-[160%] font-normal"
                                  >
                                    {pt}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        {/* Dot + connector */}
                        <div className="relative w-15 flex justify-center items-center">
                          {isLeft ? (
                            <div className="absolute w-30 h-1 bg-[#4C496D] right-6 max-[900px]:hidden" />
                          ) : (
                            <div className="absolute left-6 w-30 h-1 bg-[#4C496D] max-[900px]:hidden" />
                          )}
                          <div className="xl:w-10 lg:w-8 md:w-6 w-4 xl:h-10 lg:h-8 md:h-6 h-4 bg-[#4C496D] rounded-full border-[3px] !border-[#4C496D] z-10 max-[900px]:hidden" />
                        </div>

                        {/* Right Box */}
                        <div className="min-[900px]:w-[50%] xl:pl-10 lg:pl-6 relative top-[-30px]">
                          {!isLeft && (
                            <div
                              className="bg-[url('/assets/png/bg-image.png')] bg-no-repeat relative min-[900px]:max-w-[510px] ml-auto z-20 lg:py-[40px] md:py-[30px] py-[25px] lg:px-[35px] md:px-[30px] px-[25px] flex flex-col gap-2"
                              style={{ backgroundSize: "100% 100%" }}
                            >
                              <h3 className="lg:text-[25px] md:text-xl text-lg  font-bold leading-[150%] text-white ff-Alegreya-Sans">
                                {phase.title}
                              </h3>
                              <ul className="text-sm space-y-1">
                                {phase.points.map((pt, i) => (
                                  <li
                                    key={i}
                                    className="text-[#9E9AB4] lg:text-lg md:text-base text-sm leading-[160%] font-normal"
                                  >
                                    {pt}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="min-[900px]:hidden">
              <div className="relative">
                {/* Left vertical line */}
                <div className="absolute left-[10px] top-0 w-1 bg-[#4C496D] h-full z-0" />

                <div className="relative z-10 flex flex-col gap-6 pl-6">
                  {phasesData.map((phase, idx) => (
                    <div key={idx} className="relative">
                      {/* Dot and connector line */}
                      <div className="absolute left-[-23px] top-20 flex items-center gap-0.5 z-10">
                        {/* Dot */}
                        <div className="xl:w-10 lg:w-8 w-5 xl:h-10 lg:h-8 h-5 bg-[#4C496D] rounded-full border-[3px] !border-[#4C496D] z-10" />
                        {/* Horizontal line to box */}
                        <div className="h-1 w-10 bg-[#4C496D]" />
                      </div>

                      {/* Right side Box */}
                      <div
                        className="min-[520px]:ml-10 ml-2 bg-[url('/assets/png/bg-image.png')] hover:bg-[url('/assets/png/bg-image-1.png')] bg-no-repeat bg-cover text-white px-5 py-4 flex flex-col gap-2 z-20 max-w-[400px] relative"
                        style={{ backgroundSize: "100% 100%" }}
                      >
                        <h3 className="text-lg font-bold leading-[150%] text-white ff-Alegreya-Sans">
                          {phase.title}
                        </h3>
                        <ul className="text-sm space-y-1">
                          {phase.points.map((pt, i) => (
                            <li
                              key={i}
                              className="text-[#9E9AB4] text-sm leading-[160%] font-normal"
                            >
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Roadmap;

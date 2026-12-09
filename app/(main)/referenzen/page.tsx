import Image from "next/image";
import { GoDiamond } from "react-icons/go";
import referencesList from "@/app/content/referencesList";
import Breadcrumbs from "@/app/components/Breadcrumps";
import { Metadata } from "next";
import { div } from "framer-motion/client";
import React from "react";

export const metadata: Metadata = {
  title: "Referenzen von Jan Krösche | SEO – GEO – Google Ads",
};

export default function page() {
  const { references } = referencesList;
  return (
    <div>
      <Breadcrumbs className="hidden md:flex pt-4 px-4 lg:px-32 font-semibold" />
      <div className="mx-4 lg:mx-32 lg:max-w-2/3 lg:mb-8 lg:mt-32">
        <h1 className="hidden lg:block !text-5xl/14"> Unsere Referenzen</h1>
        <h2 className="mt-12 lg:mt-0">
          {" "}
          Seit 2017 haben wir schon{" "}
          <span className="text-custom-red">
            über 500 Firmen-Websites auf Platz 1
          </span>{" "}
          bei Google und in die ChatGPT Antworten katapultiert
        </h2>
      </div>

      <div className="flex flex-col gap-24 lg:gap-32 mt-12 lg:mt-24 md:px-4 xl:px-32">
        {references.map((s, index) => (
          <section
            key={index}
            className="bg-custom-white p-4 mx-4 lg:mx-0 lg:p-12 rounded-xl dark"
          >
            {index === 0 ? (
              <div className="xl:flex flex-row gap-16">
                {" "}
                <div className="flex-1 flex flex-col">
                  {/* <div className="grid grid-cols-2 md:grid-cols-4  gap-4">
                      <span className="text-white bg-custom-red font-semibold tracking-tight py-2 px-4 rounded-lg">
                     test
                      </span>
                      {s.services?.map((service, index) => (
                        <a
                          key={index}
                          href={service.link}
                          className="text-white bg-custom-red font-semibold tracking-tight py-2 px-4 rounded-lg"
                        >
                          {service.text}
                        </a>
                      ))}
                    </div> */}

                  <h1 className="font-semibold tracking-tight">{s.company}</h1>

                  <h2 className="text-xl font-semibold tracking-wide mt-8 mb-4">
                    {s.title}
                  </h2>
                  <p>{s.text}</p>
                  <div className="md:flex gap-12 md:mt-8">
                    <div className="flex-1  mt-8 md:mt-4 xl:mt-12">
                      <div className="flex flex-col gap-4 lg:pl-4 xl:text-xl font-semibold">
                        <div className="flex items-start gap-4">
                          <GoDiamond
                            color="rgb(231,0,53)"
                            className="h-4 flex-shrink-0 mt-2"
                          />
                          <span className="!font-bold">{s.googleResults}</span>
                        </div>
                        <div className="flex items-start gap-4">
                          <GoDiamond
                            color="rgb(231,0,53)"
                            className="h-4 flex-shrink-0 mt-2"
                          />
                          <span className="font-bold">{s.aiResults}</span>
                        </div>
                        <p className="mt-8 lg:mt-12 font-normal text-base">
                          {s.subtext}
                        </p>
                        <div className="mt-4 font-normal text-base">
                          <span className="pr-4">Leistungen:</span>
                          {s.services?.map((service, index) => (
                            <React.Fragment key={index}>
                              <a href={service.link} target="_blank" className="font-semibold underline">
                                {service.text}
                              </a>
                              {index < s.services.length - 1 ? ", " : ""}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="hidden md:block xl:hidden flex-1">
                      {s.image && (
                        <Image
                          src={s.image}
                          alt="Screenshot einer ChatGPT- oder Googlesuche"
                          height={200}
                          width={400}
                          className=" max-w-[400px]"
                        />
                      )}
                    </div>
                  </div>

                  {s.logo && (
                    <Image
                      src={s.logo}
                      style={{ width: "150px" }}
                      alt="Logo der Referenzfirma"
                      height={100}
                      width={150}
                      className="mt-8"
                    />
                  )}
                </div>
                <div className="md:hidden xl:block flex-1 mt-12 lg:mt-0">
                  {s.image && (
                    <Image
                      src={s.image}
                      style={{ width: "600px" }}
                      alt="Screenshot einer ChatGPT- oder Googlesuche"
                      height={300}
                      width={600}
                      className="mx-auto"
                    />
                  )}
                </div>
              </div>
            ) : (
              <div>
                {" "}
                <div className="flex-1 flex flex-col ">
                  <div className="flex flex-col items-start gap-4">
                    <div className="grid grid-cols-2 md:grid-cols-4  gap-4">
                      <span className="text-white bg-custom-red font-semibold tracking-tight py-2 px-4 rounded-lg">
                        Referenz
                      </span>
                      {s.services?.map((service, index) => (
                        <a
                          key={index}
                          href={service.link}
                          className="text-white bg-custom-red font-semibold tracking-tight py-2 px-4 rounded-lg"
                        >
                          {service.text}
                        </a>
                      ))}
                    </div>

                    <span className="font-semibold tracking-tight">
                      {s.company}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold tracking-wide mt-8 mb-4">
                    {s.title}
                  </h2>
                  <p>{s.text}</p>
                  <div className="flex flex-col gap-4 mt-8 lg:mt-12 lg:pl-4 lg:text-xl font-semibold">
                    <div className="flex items-center gap-4">
                      <GoDiamond
                        color="rgb(231,0,53)"
                        className="h-4 flex-shrink-0"
                      />
                      <span>{s.googleResults}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <GoDiamond
                        color="rgb(231,0,53)"
                        className="h-4 flex-shrink-0"
                      />
                      <span>{s.aiResults}</span>
                    </div>
                  </div>
                  <p className="mt-8 lg:mt-12">{s.subtext}</p>
                </div>
                <div className="mt-12 lg:mt-0 xl:min-w-1/3">
                  {s.image && (
                    <Image
                      src={s.image}
                      style={{ width: "600px" }}
                      alt="Screenshot einer ChatGPT- oder Googlesuche"
                      height={300}
                      width={500}
                    />
                  )}
                </div>
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

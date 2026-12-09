import Image from "next/image";
import { LuNotebookText } from "react-icons/lu";
import { FaGears } from "react-icons/fa6";
import { HiMagnifyingGlass } from "react-icons/hi2";
import ATF from "../components/ATF";
import Contact from "../components/Contact";
import Testimonials from "../components/Testimonials";
import Pricing from "../components/pricing/Pricing";
import Process from "../components/layouts/Process";
import { GiAirplaneDeparture } from "react-icons/gi";
import FourBoxLayout from "../components/layouts/FourBoxLayout";
import InfoBtn from "../components/buttons/InfoBtn";
import Workshops from "../components/Workshops";
import { colabCircles, processCircles } from "../content/processUi";
import atf from "../content/ATFContents";
import { standardFourBoxContent } from "../content/FourBoxLayoutContent";
import { Metadata } from "next";
import MiniTestimonals from "../components/MiniTestimonals";
import WebsiteCheck from "../components/website-check/WebsiteCheck";
import { pricingBoxes } from "../content/pricingBoxesContent";
import MailBtn from "../components/buttons/MailBtn";
import Link from "next/link";
import referencesList from "../content/referencesList";
import { FiArrowUpRight } from "react-icons/fi";
import { IoIosCheckmarkCircle } from "react-icons/io";

export const metadata: Metadata = {
  title: "Platz 1 bei Google & ChatGPT | SEO – GEO – Ads Berater",
};

export default function Home() {
  const { referencesHome } = referencesList;
  return (
    <>
      <ATF
        title={atf.homeATF.title}
        subtitle={atf.homeATF.subtitle}
        text={atf.homeATF.text}
        button={<MailBtn />}
        imgPathMobile="/images/portraits/39321-4133web.jpg"
        imgPathDesktop="/images/portraits/39321-4000_02.jpg"
      />
      <section className="bg-custom-white rounded-xl mx-4 mt-8 p-8 rounded-lg lg:hidden dark">
        <InfoBtn className="dark:bg-black" content="Das tun wir" />
        <h2 className="mt-8">
          Seit 2017 über 500 Websites auf{" "}
          <span className="text-custom-red">Platz 1 bei Google</span>{" "}
          katapultiert
        </h2>
        <p className="pt-4 font-light">
          Jan Krösche & Team sind Deine SEO, GEO und ADS Spezialisten, damit Du
          bei Google und ChatGPT die sichtbarste Firma Deiner Branche wirst. Und
          endlich mehr Neukunden-Anfragen über die Website erhälst.
        </p>
        <MailBtn className="mt-12" />
      </section>
      <MiniTestimonals />
      <section className="mt-24 lg:hidden">
        <Image
          src="/images/portraits/39321-3981.jpg"
          alt="Portrait Jan Krösche"
          width={400}
          height={600}
          className="w-full"
          priority
        />
        <p className="mx-4 mt-2 text-sm font-light text-center dark:text-custom-white">
          Jan Krösche hat bis 2025 eine der größten Onlinemarketing-Agenturen in
          Deutschland aufgebaut und geleitet. Seit 2025 arbeitet er mit einem
          spezialisierten Team selbständig.
        </p>
      </section>
      <section className="mt-24 lg:mt-32 mx-4 md:mx-16 lg:mx-32">
        <h1>
          <span className="text-custom-red">Kundenreferenzen</span> von Jan
          Krösche
        </h1>
        <p className="max-w-4xl">
          Wir unterstützen Unternehmen dabei, in den Suchergebnissen bei Google
          sichtbarer zu werden und so nachhaltig mehr Kunden zu gewinnen.
        </p>
        {referencesHome.map((references, index) => (
          <div
            key={index}
            className="mt-12 lg:mt-24 flex flex-col pb-8 lg:pb-16 border-b border-slate-300 2xl:flex-row 2xl:items-center lg:gap-12 2xl:gap-16"
          >
            <div className="flex flex-col">
              <div className="flex flex-col items-start gap-2">
                <InfoBtn content="Referenz" className="dark:bg-darkmode-blue" />
                <span className="font-semibold tracking-tight dark:text-custom-white">
                  {references.companyName}
                </span>
              </div>
              <h2 className="text-xl font-semibold tracking-wide mt-8 mb-4">
                {references.title}
              </h2>
              <div className="flex flex-col gap-4 max-w-4xl">
                <p>{references.textTop}</p>
                <p>{references.textMid}</p>
                <p>{references.textBotom}</p>
                <p className="text-sm">
                  Weitere Referenzen findest du{" "}
                  <Link
                    href={"/referenzen"}
                    className="text-custom-red underline"
                    target="_blank"
                  >
                    hier
                  </Link>
                  .
                </p>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 xl:min-w-1/3">
              <Image
                src={references.image}
                style={{ width: "600px" }}
                alt="Screenshot einer Googlesuche"
                height={300}
                width={500}
              />
            </div>
          </div>
        ))}
      </section>
      <section>
        <div className="hidden lg:block max-w-2/3 mx-auto text-center mt-32">
          <h2 className="lg:!text-3xl/10 lg:tracking-wide ">
            {" "}
            Jan Krösche hat bis 2025 eine der{" "}
            <span className="text-custom-red">
              größten Onlinemarketing-Agenturen{" "}
            </span>
            in Deutschland aufgebaut und geleitet. Seit 2025 arbeitet er mit
            einem spezialisierten Team selbständig.
          </h2>
        </div>
        <InfoBtn content="Der Ablauf" className="mt-24 lg:mt-16 mx-auto dark" />
        <h2 className="mt-4 mx-4 lg:mx-0 text-center">
          Bewährte Prozesse, sichtbare Erfolge
        </h2>
      </section>
      <Process
        className="lg:pt-12 px-4 lg:px-32 lg:pb-48"
        circles={processCircles}
      />
      <Contact className="p-8 mt-24 lg:mt-0" />
      {/* <section className="md:px-16 pt-24 lg:gap-12 lg:p-32 lg:py-32 2xl:gap-32 2xl:justify-center">
        <div className="px-4 md:px-0 flex flex-col items-start gap-8">
          <InfoBtn content="ChatGPT Ads" className="dark:bg-darkmode-blue" />
          <div className="w-full flex flex-col gap-8 lg:gap-0 lg:flex-row justify-between">
            <div>
              <p className="max-w-3xl text-base/8">
                Das renommierte Reisemagazin fvw hat mit Jan Krösche ein
                Interview zum neuen Marketingkanal ChatGPT Ads durchgeführt. In
                dem Interview spricht Jan Krösche über das Potenzial und die
                Funktionsweise von ChatGPT-Werbeanzeigen und wie touristische
                Betriebe das neue Werbeformat anwenden können.
              </p>
            </div>
            <div>
              <Link
                href={"/chatgpt-ads-agentur/"}
                className={`px-4 py-2 bg-custom-red text-white font-semibold tracking-tight rounded-xl flex items-center justify-between`}
              >
                ChatGPT Ads Agentur
                <FiArrowUpRight color="white" className="ml-4" />
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col xl:flex-row gap-16 mt-12 lg:mt-16">
          <Image
            src="/images/screenshots/chat-gpt-ads-in-der-reisebranche.png"
            style={{ width: "600px" }}
            alt="Screenshot einer Suche bei YouTube"
            height={400}
            width={600}
            className="lg:flex-1"
          />
          <div className="xl:flex-1 xl:border-l border-slate-300 px-4 md:px-0 xl:pl-16">
            <div className="">
              <h1 className="lg:max-w-lg">
                ChatGPT Ads Berater Jan Krösche in der Presse
              </h1>
              <h2 className="!font-light">Fachgebiete:</h2>
              <div className="grid gap-y-4 mt-8 md:grid-cols-2 xl:grid-cols-1 dark:text-white">
                <div className="flex items-center gap-4">
                  <IoIosCheckmarkCircle
                    className="text-custom-red shrink-0"
                    size={20}
                  />
                  <span>ChatGPT Ads</span>
                </div>
                <div className="flex items-center gap-4">
                  <IoIosCheckmarkCircle
                    className="text-custom-red shrink-0"
                    size={20}
                  />
                  <span>Google Ads</span>
                </div>
                <div className="flex items-center gap-4">
                  <IoIosCheckmarkCircle
                    className="text-custom-red shrink-0"
                    size={20}
                  />
                  <span>Search Engine Optimization (SEO)</span>
                </div>
                <div className="flex items-center gap-4">
                  <IoIosCheckmarkCircle
                    className="text-custom-red shrink-0"
                    size={20}
                  />
                  <span>Generative Engine Optimization (GEO)</span>
                </div>

                <p className="font-semibold mt-4 md:col-span-2 xl:col-span-1">
                  Das ganze Interview mit fvw finden Sie{" "}
                  <Link
                    target="_blank"
                    href={
                      "https://www.fvw.de/traveltech/daten/ki-jetzt-mit-reklameoption-werben-in-chatgpt--was-berater-kroesche-touristikern-raet-264441"
                    }
                    className="text-custom-red underline"
                  >
                    hier.
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section> */}
      <section className="flex flex-col 2xl:flex-row 2xl:items-center md:px-16 pt-24 lg:gap-12 lg:p-32 lg:py-32 2xl:gap-32 2xl:justify-center">
        <div className="flex-1 flex flex-col px-4 md:px-0">
          <h1>GEO Konferenz im Allgäu</h1>
          <p>
            Jan Krösche hält regelmäßig Vorträge zu Themen wie Sichtbarkeit,
            SEO, GEO, Google Ads und ChatGPT Ads.
          </p>
          <p className="py-4">
            Zudem tritt er als Veranstalter der GEO Konferenz im Allgäu auf, bei
            dem Firmen und Agenturen aus ganz Süddeutschland teilnehmen.
          </p>
          <MailBtn className="mt-8 w-full lg:max-w-2/3 2xl:w-full" />
        </div>
        <div className="mt-24 lg:mt-12 xl:min-w-1/3">
          <Image
            src="/images/geo_conference_05_26.jpg"
            style={{ width: "600px" }}
            alt="Screenshot einer Suche bei YouTube"
            height={400}
            width={600}
            className="mx-auto"
          />
          <p className="text-sm font-light p-8 max-w-xl mx-auto text-center">
            Geo-Konferenz in Bad Wörishofen vom 8. Mai 2026
          </p>
        </div>
      </section>
      <section className="bg-custom-white px-4 pt-24 md:pt-32 lg:px-32 lg:py-32 dark:bg-black mt-24 lg:mt-0 dark:mt-0">
        <h1 className="text-center">
          Wir haben über 500 Firmenwebsites{" "}
          <span className="text-custom-red"> auf Platz 1</span> optimiert
        </h1>{" "}
        <InfoBtn
          content="Erfolgsgeschichten"
          className="mx-auto mt-16 dark:bg-darkmode-blue"
        />
        <h2 className="mt-4 text-center">
          Messbarer Erfolg und nachhaltiges Wachstum durch SEO, GEO & SEA
        </h2>
        <Testimonials className="py-24 lg:pb-48 " />
      </section>
      <section className=" flex flex-col lg:flex-row gap-12 lg:p-32 lg:py-24 2xl:gap-32 2xl:justify-center dark">
        <div className="lg:min-w-1/2 2xl:min-w-1/3 lg:relative">
          <div className="lg:absolute lg:-top-48">
            <Image
              src="/images/portraits/39321-4133web.jpg"
              alt="Portrait Jan Krösche"
              width={400}
              height={600}
              className="w-full"
            />
            <p className="p-4 italic mx-auto text-center font-light text-sm dark:text-custom-white">
              "Wir helfen Unternehmen dabei, die Nummer 1 ihrer Branche werden"
            </p>
          </div>
        </div>
        <div className="mx-4 lg:mx-0 2xl:max-w-1/2 3xl:max-w-1/3 dark:text-custom-white">
          <h1 className="lg:!text-2xl lg:tracking-wide lg:font-semibold mb-4 lg:mb-8">
            Wir bringen Dich bei{" "}
            <span className="text-custom-red">Google & ChatGPT</span> ganz nach
            vorne
          </h1>
          <p className="font-light lg:font-normal">
            {" "}
            Deine Website wird im Netz nicht gefunden? Dein größter Konkurrent
            erscheint immer vor Dir? Das ist natürlich ärgerlich, weil Dir
            dadurch viele Anfragen entgehen und die Neukunden bei Deiner
            Konkurrenz landen. Genau auf diese Problemstellung haben wir uns
            spezialisiert.
          </p>
          <div className="flex flex-col lg:gap-4 lg:pl-4 pt-8">
            <div className="lg:hidden flex items-end gap-4">
              <HiMagnifyingGlass
                color="rgb(231,0,53)"
                size={48}
                className="max-w-8 lg:max-w-full lg:min-w-8"
              />
              <h2>Deine Spezialisten</h2>
            </div>
            <p className="lg:hidden font-light">
              {" "}
              Jan Krösche & Team sind Deine SEO, GEO und Ads Spezialisten, damit
              Du bei Google und ChatGPT die sichtbarste Firma Deiner Branche
              wirst. Und endlich mehr Neukunden-Anfragen über die Website
              erhälst
            </p>
            <div className="hidden lg:flex items-center gap-4">
              <HiMagnifyingGlass
                color="rgb(231,0,53)"
                size={48}
                className="min-w-8"
              />
              <p>
                {" "}
                Jan Krösche & Team sind Deine SEO, GEO und Ads Spezialisten,
                damit Du bei Google und ChatGPT die sichtbarste Firma Deiner
                Branche wirst. Und endlich mehr Neukunden-Anfragen über die
                Website erhälst
              </p>
            </div>
            <div className="lg:hidden mt-8 flex items-end gap-4">
              <GiAirplaneDeparture
                color="rgb(231,0,53)"
                size={48}
                className="max-w-8 lg:max-w-full lg:min-w-8"
              />
              <h2>Google & ChatGPT Platz 1</h2>
            </div>
            <p className="lg:hidden font-light">
              {" "}
              Seit 2017 haben wir schon über 500 Firmen auf Platz 1 bei Google
              und ChatGPT katapultiert
            </p>
            <div className="hidden lg:flex items-center gap-4">
              <GiAirplaneDeparture
                color="rgb(231,0,53)"
                size={24}
                className="min-w-8"
              />
              <p>
                {" "}
                Seit 2017 haben wir schon über 500 Firmen auf Platz 1 bei Google
                und ChatGPT katapultiert
              </p>
            </div>
            <div className="lg:hidden mt-8 flex items-end gap-4">
              <LuNotebookText
                color="rgb(231,0,53)"
                size={48}
                className="max-w-8 lg:max-w-full lg:min-w-8"
              />
              <h2>Wir unterstützen Dich</h2>
            </div>
            <p className="lg:hidden font-light">
              {" "}
              Selbständig Arbeitende verschiedenster Branchen profitieren von
              mehr Sichtbarkeit (Makler, Ärzte, IT-Dienstleister, Therapeuten,
              Handwerker, Hoteliers, Steuerberater, Designer)
            </p>
            <div className="hidden lg:flex items-center gap-4">
              <LuNotebookText
                color="rgb(231,0,53)"
                size={24}
                className="min-w-8"
              />
              <p>
                {" "}
                Selbständig Arbeitende verschiedenster Branchen profitieren von
                mehr Sichtbarkeit (Makler, Ärzte, IT-Dienstleister, Therapeuten,
                Handwerker, Hoteliers, Steuerberater, Designer)
              </p>
            </div>
            <div className="lg:hidden mt-8 flex items-end gap-4">
              <FaGears
                color="rgb(231,0,53)"
                size={48}
                className="max-w-8 lg:max-w-full lg:min-w-8"
              />
              <h2>Sichtbarkeit im Netz</h2>
            </div>
            <p className="lg:hidden font-light">
              {" "}
              Insbesondere für technischorientierte Firmen, die vorallem digital
              gefunden werden, ist die Sichtbarkeit essentiell, um
              Neukundenanfragen zu generieren (Maschinenbau, Software-Firmen,
              Hersteller, Ingenieure, Baufirmen, Kunststoffproduzenten)
            </p>
            <div className="hidden lg:flex items-center gap-4">
              <FaGears color="rgb(231,0,53)" size={24} className="min-w-8" />
              <p>
                {" "}
                Insbesondere für technischorientierte Firmen, die vorallem
                digital gefunden werden, ist die Sichtbarkeit essentiell, um
                Neukundenanfragen zu generieren (Maschinenbau, Software-Firmen,
                Hersteller, Ingenieure, Baufirmen, Kunststoffproduzenten)
              </p>
            </div>
          </div>
          <p className="pt-8 font-light lg:font-normal">
            Wir arbeiten ohne Branchenfokus und sind in Deutschland, Österreich,
            Norditalien & der Schweiz für unsere Kunden unterwegs.
          </p>
          <MailBtn className="mt-12" />
        </div>
      </section>
      <section className="bg-custom-white">
        <h2 className="text-center lg:text-start px-4 lg:px-32 pt-24 md:pt-32 lg:mx-0 mt-24 lg:mt-16">
          Unsere 3 Preispakete
        </h2>
        <InfoBtn
          content="Angebot"
          className="mx-auto lg:mx-32 mt-4 mb-8 lg:mb-16 dark:bg-darkmode-blue"
        />
        <Pricing
          pricingBoxes={pricingBoxes}
          className="bg-custom-white px-4 pt-12 lg:pb-24 lg:pt-0 lg:px-8 2xl:px-32"
        />
      </section>
      <Workshops />
      <section className="mt-24 lg:mt-32">
        <div className="mx-4 lg:mx-0 lg:max-w-2/3 lg:mx-auto text-center">
          <h2 className="lg:!text-3xl/10 lg:tracking-wide ">
            Endlich{" "}
            <span className="text-custom-red">Platz 1 bei Google: </span>
            So läuft unsere Zusammenarbeit ab
          </h2>
        </div>
        <InfoBtn
          content="Persönlicher Ansprechpartner"
          className="mx-auto mt-16 dark:bg-darkmode-blue"
        />
        <h2 className="mt-4 text-center">Direkter Kontakt, keine Umwege</h2>
      </section>
      <Process
        className="pt-12 px-4 lg:px-32 lg:pb-48 "
        circles={colabCircles}
      />
      <div className="hidden lg:block">
        <Contact className="p-8 mt-24 lg:mt-0 lg:mx-32" />
      </div>
      {/* <WebsiteCheck className="mt-32 lg:max-w-[1500px] lg:mx-auto" /> */}
      <section className="py-24 lg:py-32 lg:mt-32 flex flex-col item-center bg-custom-white">
        <div className="px-4 md:px-16 lg:px-32 ">
          <h1 className="text-center">
            {" "}
            Keine Lust mehr, hinter Deinem{" "}
            <span className="text-custom-red">größten Wettbewerber</span>{" "}
            hinterherzulaufen?
          </h1>
        </div>
        <InfoBtn
          content="Unser Ziel"
          className="mx-auto mt-16 dark:bg-darkmode-blue"
        />
        <h2 className="mt-4 text-center">Wir stärken deine Sichtbarkeit</h2>
        <div className="bg-custom-white dark:bg-black">
          <FourBoxLayout
            boxes={standardFourBoxContent}
            className="px-4 md:px-8 lg:px-32 pt-8  max-w-7xl"
          />
        </div>
      </section>
    </>
  );
}

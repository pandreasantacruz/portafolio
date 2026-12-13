"use client";
import React, { useEffect, useState } from "react";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";
import Image from "next/image";
import { LandingPictures } from "../../helpers/landing";
import { useTranslations } from "next-intl";

const CarouselLanding = () => {
  const t = useTranslations("Landing");
  const tP = useTranslations("Proyects");

  const images = LandingPictures;
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1,
    );
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="flex flex-col max-w-full gap-6 pb-4 overflow-hidden text-black bg-white md:flex-row dark:bg-blackP dark:text-white">
      {/* Carrusel */}
      <div className="relative w-full max-w-[300px] aspect-[4/5] mx-auto md:mx-0">
        <Image
          src={images[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
          fill
          className="object-contain rounded-xl"
        />
        <button
          onClick={prevSlide}
          className="absolute p-2 -translate-y-1/2 rounded-full shadow-md top-1/2 left-2 bg-[#B3C3F3] hover:bg-[#EF3C62]"
        >
          <GoChevronLeft />
        </button>
        <button
          onClick={nextSlide}
          className="absolute p-2 -translate-y-1/2 rounded-full shadow-md top-1/2 right-2 bg-[#B3C3F3] hover:bg-[#EF3C62]"
        >
          <GoChevronRight />
        </button>
        <div className="absolute flex space-x-2 transform -translate-x-1/2 bottom-4 left-1/2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full ${
                index === currentIndex ? "bg-verde" : "bg-grisP"
              }`}
            ></button>
          ))}
        </div>
      </div>

      {/* Texto */}
      <div className="flex flex-col justify-center w-full max-w-md px-4 space-y-4 md:px-0">
        <p className="text-lg font-medium text-justify break-words">
          {t("Landing1")}
        </p>
        <p className="text-lg font-medium text-justify break-words font-bebas">
          {tP("Pr")}
        </p>
        <p className="text-lg text-justify break-words">{t("Landing2")}</p>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          <a
            target="_blank"
            href="https://custombytes.repairmax-ads.us/console"
          >
            <button className="w-full min-h-[56px] px-4 py-2 bg-[#B3C3F3] rounded-lg hover:bg-[#EF3C62] transition-colors text-center">
              {t("Ex1")}
            </button>
          </a>
          <a
            target="_blank"
            href="https://link.repairmaxcrm.com/preview/qvsafTjqe8iIyeCN1D7H"
          >
            <button className="w-full min-h-[56px] px-4 py-2 bg-[#B3C3F3] rounded-lg hover:bg-[#EF3C62] transition-colors text-center">
              {t("Ex2")}
            </button>
          </a>
          <a
            target="_blank"
            href="https://link.repairmaxcrm.com/preview/mtDFUEXj3ioNxnDC280l"
          >
            <button className="w-full min-h-[56px] px-4 py-2 bg-[#B3C3F3] rounded-lg hover:bg-[#EF3C62] transition-colors text-center">
              {t("Ex3")}
            </button>
          </a>

          <a
            target="_blank"
            href="https://newburymulti-service.repairmax-ads.us/buyback"
          >
            <button className="w-full min-h-[56px] px-4 py-2 bg-[#B3C3F3] rounded-lg hover:bg-[#EF3C62] transition-colors text-center">
              {t("Ex6")}
            </button>
          </a>

          <a target="_blank" href="https://24hrtrailerrepair.com/home">
            <button className="w-full min-h-[56px] px-4 py-2 bg-[#B3C3F3] rounded-lg hover:bg-[#EF3C62] transition-colors text-center">
              {t("Ex4")}
            </button>
          </a>

          <a
            target="_blank"
            href="https://cgc-computers.myshopify.com/?preview_theme_id=155792179379"
          >
            <button className="w-full min-h-[56px] px-4 py-2 bg-[#B3C3F3] rounded-lg hover:bg-[#EF3C62] transition-colors text-center">
              {t("Ex5")}
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default CarouselLanding;

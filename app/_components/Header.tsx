"use client";

import React from "react";
import Image from "next/image";

const Header = () => {
  return (
    <div>
      <nav className="flex w-full items-center justify-between border-t border-b border-neutral-200 px-4 py-4 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <Image
            src="/logo.svg"
            alt="MicroSponsor Logo"
            width={28}
            height={28}
            className="rounded-full"
          />
          <h1 className="text-base font-bold md:text-2xl">MicroSponsor</h1>
        </div>
        <button className="w-24 transform rounded-lg bg-black px-6 py-2 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-800 md:w-32 dark:bg-white dark:text-black dark:hover:bg-gray-200">
          Get Started
        </button>
      </nav>
    </div>
  );
};

export default Header;
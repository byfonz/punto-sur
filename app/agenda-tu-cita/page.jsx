"use client";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import Form from "@/components/Form";

export default function Page() {
  return (
    <div className=" w-screen h-screen py-10 justify-items-center bg-[url('https://res.cloudinary.com/dwjc5oivl/image/upload/v1750797327/punto-sur_3_zpd3eg.jpg')] bg-center bg-cover">
      <div className="relative w-full h-full place-content-center  place-items-center space-y-5">
        <h2 className="text-4xl text-black font-semibold">Agenda tu Visita</h2>
        <Form />
      </div>
      <div className="w-full h-full"></div>
      
    </div>
  );
}

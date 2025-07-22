import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { TfiRulerAlt2 } from "react-icons/tfi";
import { IoBedOutline } from "react-icons/io5";
import { LiaBathSolid } from "react-icons/lia";
import { FaChevronRight } from "react-icons/fa6";
import { IoIosPin } from "react-icons/io";


const ProductCard = ({ data }) => {
  const product = data?.products?.data?.[0]?.attributes;
  const mainBanner = data?.products?.data?.[0]?.attributes;
  const productDetails = data?.products?.data?.[0]?.attributes?.details;
  const productPricing = data?.products?.data?.[0]?.attributes?.price;

  const router = useRouter();

  return (
    <Link href={"/modelos"} className="w-full">
      <div className="block min-w-full">
        <img src={product} alt="" className="property-card-image" />
        {/* Card Body */}
        <div className="w-full block pt-6 space-y-3">
          {/* Property Title */}
          <div className="block space-y-2">
            <p className="font-nexa text-2xl font-bold uppercase">
              {product?.title}
            </p>
            <div className="flex w-full justify-between">
                <p className="text-sm font-medium p-2 border rounded">${productDetails?.price}.00 MXN</p>
                <button className="flex p-2 space-x-1 items-center bg-zinc-950 border boder-primary rounded">
                  <p className="font-medium">Ver Más</p>
                  <FaChevronRight className="text-sm" />
                </button>
            </div>
          </div>
          {/* Property Details */}
          <div className="w-full block md:flex space-y-3 items-center justify-between">
            <div className="border-b my-6"></div>
            <div className="w-full flex space-x-4 items-center">
              <div className="property-detail-item">
                <TfiRulerAlt2 className="text-2xl"/>
                <p className="font-medium">{productDetails?.construction || 0}</p>
              </div>
              <div className="property-detail-item pl-2">
                <IoBedOutline className="text-2xl"/>
                <p className="font-medium">{productDetails?.bedrooms || 0}</p>
              </div>
              <div className="property-detail-item pl-2">
                <LiaBathSolid className="text-2xl"/>
                <p className="font-medium">{productDetails?.bathrooms || 0}</p>
              </div>
            </div>
            {/* Card Button */}
            <button
              onClick={() => router.push(`/modelos/${product}`)}
              className="flex space-x-2 items-center"
            >
              <span className="font-carmen font-medium text-lg">
                Contactar con un Agente
              </span>
              <FaChevronRight className="text-sm" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

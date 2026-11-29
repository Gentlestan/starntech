
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { colar1000Packages } from "@/data/colar1000";

const products = [
  {
    ...colar1000Packages.neo,
    image: "/images/colar1000/neo-1.webp",
    href: "/gadgets/solar-solutions/colar1000-neo",
    description:
      "A 300W portable solar power station for everyday backup power needs.",
  },
  {
    ...colar1000Packages.pro,
    image: "/images/colar1000/pro-1.webp",
    href: "/gadgets/solar-solutions/colar1000-pro",
    description:
      "A 300W portable solar power station with the Colar1000 Pro design.",
  },
  {
    ...colar1000Packages.plus,
    image: "/images/colar1000/plus-1.webp",
    href: "/gadgets/solar-solutions/colar1000-plus",
    description:
      "A 500W portable solar power station for a wider range of household loads.",
  },
];

export default function SolarProductsPage() {
  return (
    <>
      <Head>
        <title>Colar Solar Power Stations | Starntech</title>
        <meta
          name="description"
          content="Explore Colar1000 Neo, Pro and Plus portable solar power stations. Compare their inverter outputs, package prices and current free solar fan offer."
        />
        <meta
          property="og:title"
          content="Colar Solar Power Stations | Starntech"
        />
        <meta
          property="og:description"
          content="Explore the Colar1000 range and find a portable solar power station that suits your power needs."
        />
      </Head>

      <main className="min-h-screen bg-white text-gray-900">
        {/* HERO */}
        <section className="bg-gradient-to-br from-gray-950 via-green-950 to-green-800 text-white">
          <div className="max-w-7xl mx-auto px-5 py-16 md:py-24">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-widest text-green-300">
                Starntech Solar Power Solutions
              </p>

              <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                Explore Colar Solar Power Stations
              </h1>

              <p className="mt-6 text-base md:text-lg leading-8 text-gray-200 max-w-2xl">
                Discover the Colar1000 range of portable solar power
                stations. Compare the available models and choose an
                option that matches your power requirements.
              </p>

              <a
                href="#solar-products"
                className="inline-flex items-center justify-center mt-8 rounded-lg bg-green-500 hover:bg-green-400 text-white font-bold px-7 py-4 transition"
              >
                Explore the Models
              </a>
            </div>
          </div>
        </section>

        {/* PRODUCT CARDS */}
        <section
          id="solar-products"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20"
        >
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-bold uppercase tracking-wider text-green-700">
              The Colar1000 Range
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold mt-3">
              Choose Your Colar1000 Model
            </h2>

            <p className="text-gray-600 mt-4 leading-7">
              Each package comes with a FREE 18-inch Colar Solar Fan.
              Select a model below to see its features and full details.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {products.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-xl transition-shadow"
              >
                <Link
                  href={product.href}
                  className="block"
                  aria-label={`View ${product.name}`}
                >
                  <div className="relative aspect-[4/3] bg-gray-50">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-5 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </Link>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-green-700">
                      {product.output} Output
                    </span>

                    <span className="text-xs font-semibold text-gray-500">
                      {product.quantity}{" "}
                      {product.quantity === 1 ? "Unit" : "Units"}
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold mt-3">
                    {product.name}
                  </h3>

                  <p className="text-sm text-gray-600 leading-6 mt-3 min-h-[48px]">
                    {product.description}
                  </p>

                  <div className="mt-5 rounded-xl bg-green-50 border border-green-100 p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-green-800">
                      Package Price
                    </p>

                    <p className="text-3xl font-extrabold text-gray-950 mt-1">
                      ₦{product.price.toLocaleString("en-NG")}
                    </p>

                    <p className="text-xs text-gray-600 mt-1">
                      {product.quantity}{" "}
                      {product.quantity === 1 ? "unit" : "units"} in this package
                    </p>
                  </div>

                  <div className="flex items-start gap-3 mt-5">
                    <span className="text-xl" aria-hidden="true">
                      🎁
                    </span>

                    <div>
                      <p className="font-bold text-sm text-gray-900">
                        {product.freeGift}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Included with this package
                      </p>
                    </div>
                  </div>

                  <Link
                    href={product.href}
                    className="flex items-center justify-center w-full mt-6 rounded-lg bg-green-700 hover:bg-green-800 text-white font-bold py-3.5 px-5 transition"
                  >
                    View Product Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

import Image from "next/image";

const menuItems = [
  {
    name: "Cappuccino",
    description: "Coffee 50% | Milk 50%",
    price: "$6.50",
    imageSrc: "/cofe-web/Rectangle%207.png",
  },
  {
    name: "Hot Milk",
    description: "Hot milk with less sugar",
    price: "$4.25",
    imageSrc: "/cofe-web/Rectangle%208.png",
  },
  {
    name: "Espresso",
    description: "Intense, pure coffee shot",
    price: "$2.50",
    imageSrc: "/cofe-web/Rectangle%2021.png",
  },
  {
    name: "Macchiato",
    description: "Espresso \"stained\" with a dollop of foam",
    price: "$6.50",
    imageSrc: "/cofe-web/Rectangle%2017.png",
  },
  {
    name: "Mocha",
    description: "Espresso with chocolate and milk",
    price: "$8.25",
    imageSrc: "/cofe-web/Rectangle%2023.png",
  },
  {
    name: "Waffle",
    description: "Crispy outside, fluffy inside",
    price: "$5.50",
    imageSrc: "/cofe-web/Rectangle%2027.png",
  },
];

export default function SpecialMenu() {
  return (
    <section className="bg-[#F6EBDA]">
      <div className="mx-auto w-full max-w-6xl px-6 pb-24 md:px-12">
        <h2 className="mb-10 text-center text-2xl font-semibold text-[#795039] md:text-3xl">
          Special menu for you
        </h2>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {menuItems.map((item) => (
            <article
              key={item.name}
              className="flex flex-col items-center rounded-2xl bg-[#FFBF6A] p-4 text-center shadow-sm"
            >
              <div className="relative h-40 w-full overflow-hidden rounded-xl bg-white/80">
                <Image
                  src={item.imageSrc}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-[#4A2C2A]">
                {item.name}
              </h3>
              <p className="text-xs text-[#795039]">{item.description}</p>
              <p className="text-xs font-semibold text-[#4A2C2A]">
                {item.price}
              </p>
              <button className="mt-3 rounded-full bg-[#4A2C2A] px-4 py-2 text-xs font-semibold text-[#F6EBDA]">
                Order Now
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

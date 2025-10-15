export default function Services() {
  return (
    <div className="w-full h-[1036px] flex flex-col gap-[10px] py-[112px] relative items-center">
      <img
        src={
          "https://res.cloudinary.com/dqd01lbfy/image/upload/v1760535145/Vector_vgbisl.png"
        }
        className="absolute top-[51px] left-[-191px]"
      />
      <div className="w-[1400px] h-[812px] grid grid-cols-[680px_320px_320px] grid-rows-[386px_386px] gap-x-10 gap-y-10 mx-auto">
        <div className="flex flex-col gap-[10px] h-[386px] border border-gray-300 p-6 rounded-xl col-start-1 row-start-1 row-span-2">
          <p className="text-blue-500 font-medium">Categories</p>
          <h2 className="text-4xl font-bold leading-tight text-gray-900">
            Explore best properties <br /> with expert services.
          </h2>
          <p className="text-gray-600 text-lg">
            Discover a diverse range of premium properties, from luxurious
            apartments to spacious villas, tailored to your needs.
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-full w-fit transition">
            View property lists
          </button>
        </div>
        <img
          className="w-[680px] h-[386px] col-start-2 row-start-1 col-span-2 object-cover rounded-lg"
          src="https://res.cloudinary.com/dqd01lbfy/image/upload/v1760536312/Frame_441_kfpwlq.png"
          alt="Main property"
        />
        <img
          className="w-[680px] h-[386px] col-start-1 row-start-2 object-cover rounded-lg relative"
          src="https://res.cloudinary.com/dqd01lbfy/image/upload/v1760536267/image_toj2xf.png"
          alt="Luxury villas"
        />
        <img
          className="w-[320px] h-[386px] col-start-2 row-start-2 object-cover rounded-lg"
          src="https://res.cloudinary.com/dqd01lbfy/image/upload/v1760536275/image_2_pand6n.png"
          alt="Apartment"
        />
        <img
          className="w-[320px] h-[386px] col-start-3 row-start-2 object-cover rounded-lg"
          src="https://res.cloudinary.com/dqd01lbfy/image/upload/v1760536270/image_1_waa8ul.png"
          alt="Office"
        />
      </div>
    </div>
  );
}

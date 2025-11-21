import React from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLoaderData } from "react-router";
import { useRef } from "react";

const Coverage = () => {
  const mapRef = useRef(null);
  const handleSearch = (e) => {
    e.preventDefault();
    const location = e.target.location.value;
    const district = serviceCenters.find((c) =>
      c.district.toLowerCase().includes(location.toLowerCase())
    );
    if (district) {
      const coord = [district.latitude, district.longitude];
      console.log(district, coord);
      mapRef.current.flyTo(coord, 14);
    }
  };
  const position = [23.685, 90.3563];
  const serviceCenters = useLoaderData();
  console.log(serviceCenters);

  return (
    <div className=" flex justify-center py-10 w-[90%] mx-auto h-screen">
      <div className="w-full max-w-5xl">
        {/* Title */}
        <h1 className="text-3xl font-bold mb-4">
          We are available in 64 districts
        </h1>

        <form onSubmit={handleSearch} className="join py-6">
          <input className="input join-item" name="location" />
          <button className=" join-item rounded-r-full btn bg-[#D7F56D] text-black font-semibold px-6 ">
            Search
          </button>
        </form>

        {/* Map */}
        <div className="h-[400px]  rounded-xl  overflow-hidden shadow-lg">
          <MapContainer
            center={position}
            zoom={7}
            scrollWheelZoom={false}
            className="h-full w-full"
            ref={mapRef}
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {serviceCenters.map((center, index) => (
              <Marker
                key={index}
                position={[center.latitude, center.longitude]}
              >
                <Popup>
                  <strong>{center.district}</strong> <br /> Service Area:{" "}
                  {center.covered_area.join(", ")}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default Coverage;

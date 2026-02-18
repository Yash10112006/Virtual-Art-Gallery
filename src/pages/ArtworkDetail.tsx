import { useParams } from "react-router-dom";
import { useState } from "react";

import artworksData from "../data/artworksData";
 // Move artworksData to a separate file for reuse or import from FeaturedArtworks

const ArtworkDetail = () => {
  const { id } = useParams<{ id: string }>();
  const artwork = artworksData.find((art) => art.id === Number(id));

  const [pincode, setPincode] = useState("");
  const [pincodeMessage, setPincodeMessage] = useState("");

  if (!artwork) {
    return <p className="text-center text-white mt-20">Artwork not found.</p>;
  }

  const checkPincode = () => {
    // Dummy example: just check if pincode is 6 digits
    if (/^\d{6}$/.test(pincode)) {
      setPincodeMessage("Delivery available in your area!");
    } else {
      setPincodeMessage("Sorry, delivery not available in your area.");
    }
  };

  return (
    <section className="max-w-5xl mx-auto p-6 bg-gradient-to-br from-indigo-950 to-purple-900 text-white rounded-lg mt-12">
      <div className="flex flex-col md:flex-row gap-8">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full md:w-1/2 object-contain rounded-lg"
          draggable={false}
        />
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-4">{artwork.title}</h1>
            <p className="text-lg text-purple-300 mb-2">By {artwork.artist}</p>
            <p className="text-2xl font-semibold mb-6">{artwork.price}</p>
            <p className="mb-6 text-white/80">
              {/* Example description, replace with real data */}
              This exquisite piece, titled <strong>{artwork.title}</strong>, showcases the unique style of {artwork.artist}.
              Its blend of colors and composition evokes deep emotions and makes it a perfect addition to your collection.
            </p>
          </div>

          <div className="mb-6">
            <label htmlFor="pincode" className="block mb-2 font-semibold">
              Enter your Pincode for delivery options:
            </label>
            <input
              id="pincode"
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              placeholder="e.g. 110001"
              className="w-48 px-4 py-2 rounded-md text-black"
            />
            <button
              onClick={checkPincode}
              className="ml-4 px-4 py-2 bg-purple-700 rounded-md hover:bg-purple-800 transition text-white font-semibold"
            >
              Check
            </button>
            {pincodeMessage && (
              <p className="mt-2 text-sm text-purple-300">{pincodeMessage}</p>
            )}
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => alert("Added to cart!")}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition"
            >
              Add to Cart
            </button>
            <button
              onClick={() => alert("Proceeding to buy!")}
              className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold hover:bg-purple-200 transition"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArtworkDetail;

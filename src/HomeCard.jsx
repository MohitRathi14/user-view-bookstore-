import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ImageSlider from "./ImageSlider";

const apiUrl = import.meta.env.VITE_API_URL;
import Footer from "./Footer";
function HomeCard() {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios({
      url: apiUrl + "/books/user/home",
      method: "get",
      params: { limit: 10 },
    })
      .then((result) => setBooks(result.data.data))
      .catch(() => {});
  }, []);

  function goToBookDetailPage(id) {
    navigate("/book/detail/" + id);
  }

  return (
    <div className="space-y-10">
      {/* Image Slider */}
      <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
        <ImageSlider />
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {books.map((book, index) => (
          <div
            key={index}
            onClick={() => goToBookDetailPage(book._id)}
            className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
          >
            {/* Book Image */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={book.image}
                alt={book.bookTitle}
                className="object-cover h-full w-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                <button
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold px-5 py-2 rounded-full shadow-md hover:shadow-lg transition-all"
                >
                  View Details
                </button>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                {book.bookTitle}
              </h3>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                {book.shortDescription}
              </p>

              {/* Price & Discount Section */}
              <div className="flex items-center justify-between mt-3">
                <div>
                  <div className="inline-block bg-emerald-500 text-white text-xs font-semibold rounded-full px-2.5 py-1 shadow-sm">
                    ⭐ {(3.4 + index).toFixed(1)}
                  </div>
                </div>
                <div className="text-right">
                  {book.DiscountDetail.length === 0 && (
                    <div className="font-bold text-gray-900">
                      ₹ {book.originalPrice}
                    </div>
                  )}
                  {book.DiscountDetail.length > 0 &&
                    book.DiscountDetail[0].discountType === "fixed" && (
                      <div>
                        <div className="text-lg font-bold text-gray-900">
                          ₹ {book.DiscountDetail[0].finalPrice}
                        </div>
                        <div className="text-sm text-gray-400 line-through">
                          ₹ {book.originalPrice}
                        </div>
                        <div className="inline-block bg-yellow-400 text-gray-800 text-xs px-2 py-0.5 rounded mt-1">
                          ₹ {book.DiscountDetail[0].discountValue} off
                        </div>
                      </div>
                    )}
                  {book.DiscountDetail.length > 0 &&
                    book.DiscountDetail[0].discountType === "percentage" && (
                      <div>
                        <div className="text-lg font-bold text-gray-900">
                          ₹ {book.DiscountDetail[0].finalPrice}
                        </div>
                        <div className="text-sm text-gray-400 line-through">
                          ₹ {book.originalPrice}
                        </div>
                        <div className="inline-block bg-yellow-400 text-gray-800 text-xs px-2 py-0.5 rounded mt-1">
                          {book.DiscountDetail[0].discountValue}% off
                        </div>
                      </div>
                    )}
                </div>
              </div>

              <div className="text-sm text-gray-500 mt-3">
                {book.binding} · {book.authorName}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div><Footer></Footer></div>
    </div>

  );
}

export default HomeCard;

import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { ShoppingCart, CreditCard } from "lucide-react";
import { useNavigate } from "react-router-dom";
const apiUrl = import.meta.env.VITE_API_URL;

function BookDetail() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const params = useParams();
  const [book, setBook] = useState(null);
  const [pinCode, setPinCode] = useState("");
  const [result, setResult] = useState({});
  const [showMessage, setShowMesssage] = useState(false);
  const id = params.id;
  function loadUser() {
    const raw = localStorage.getItem("userData");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setUser(parsed);
        return parsed;
      } catch (e) {
        return null;
      }
    }
    return null;
  }
  function AddToCart(currentUser = user) {
    if (!currentUser) {
      alert('No user available to add to cart');
      return;
    }

    axios({
      url: apiUrl + "/user/add/to/cart",
      method: "post",
      headers: {
        Authorization: `Bearer ${currentUser.token}`,
      },
      data: {
        bookId: id,
        quantity: 1,
      },
    })
      .then((res) => {
        if (res.data.success) {
          alert("Book added to cart successfully");
          navigate("/cart");
        } else {
          alert("Failed to add book to cart");
        }
      })
      .catch((err) => alert(err));
  }


  useEffect(() => {
    axios({ url: apiUrl + "/user/book/" + id, method: "get" })
      .then((result) => setBook(result.data.data))
      .catch((err) => alert(err));
  }, [params]);

  // ensure user state is hydrated on mount so we can check login status when clicking
  useEffect(() => {
    loadUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!book) return <div className="p-8 text-center text-gray-600">Loading...</div>;

  function checkPinCode() {
    if (pinCode.length !== 6) {
      alert("Please Enter the Correct PinCode");
    } else {
      axios({ url: apiUrl + "/check/pincode/" + pinCode, method: "get" })
        .then((res) => {
          if (res.data.success) {
            setResult(res.data.data);
            setShowMesssage(true);
          }
        })
        .catch((err) => alert(err));
    }
  }

  return (
    <div className="max-w-6xl mx-auto bg-white p-8 rounded-2xl shadow-lg mt-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Image & Buttons */}
        <div className="md:col-span-1 flex flex-col items-center">
          <img
            src={book.image}
            alt={book.bookTitle}
            className="w-full rounded-2xl shadow-md hover:shadow-lg transition-transform hover:scale-105 duration-300"
          />
          <div className="mt-6 flex gap-4 w-full">
            <button className="flex-1 bg-linear-to-r from-blue-500 to-indigo-600 text-white py-2.5 rounded-full shadow-md hover:opacity-90 flex items-center justify-center gap-2 transition-all "
            style={{borderRadius:"1.3rem"}}
            >
              <CreditCard size={18} />
              BUY NOW
            </button>
            <button
              className="flex-1 bg-linear-to-r from-amber-400 to-orange-500 text-black py-2.5 rounded-full shadow-md hover:opacity-90 flex items-center justify-center gap-2 transition-all"
              style={{ borderRadius: "1.3rem" }}
              onClick={() => {
                // prefer current user state; if not present try to hydrate from localStorage
                const currentUser = user || loadUser();
                if (!currentUser) {
                  alert("Please login to add to cart");
                  navigate('/login');
                  return;
                }
                AddToCart(currentUser);
              }}
            >
              <ShoppingCart size={18} />
              ADD TO CART
            </button>
          </div>
        </div>

        {/* Book Details */}
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold text-gray-800 tracking-tight">{book.bookTitle}</h2>
          <p className="text-sm text-gray-500 mt-1">
            {book.binding} · {book.authorName}
          </p>
          <p className="mt-4 text-gray-700 leading-relaxed">{book.shortDescription}</p>

          {/* Price Section */}
          <div className="mt-6">
            {book.DiscountDetail.length === 0 && (
              <div className="text-2xl font-semibold text-gray-800">
                ₹ {book.originalPrice}
              </div>
            )}
            {book.DiscountDetail.length > 0 && (
              <div>
                <div className="text-3xl font-bold text-green-700">
                  ₹ {book.DiscountDetail[0].finalPrice}
                </div>
                <div className="text-sm text-gray-400 line-through">
                  ₹ {book.originalPrice}
                </div>
                <div className="inline-block bg-green-600 text-white text-xs px-2 py-1 rounded-full mt-2">
                  {book.DiscountDetail[0].discountType === "percentage"
                    ? `${book.DiscountDetail[0].discountValue}% off`
                    : `₹${book.DiscountDetail[0].discountValue} off`}
                </div>
              </div>
            )}
          </div>

          {/* Long Description */}
          <div className="mt-6 text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
            {book.longDescription}
          </div>

          {/* Meta Info */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="text-gray-600">
              <span className="font-medium text-gray-800">Language:</span> {book.language}
            </div>
            <div className="text-gray-600">
              <span className="font-medium text-gray-800">Binding:</span> {book.binding}
            </div>
            <div className="text-gray-600">
              <span className="font-medium text-gray-800">Replaceable:</span>{" "}
              {book.isisReplaceable ? "YES" : "NO"}
            </div>
            <div className="text-gray-600">
              <span className="font-medium text-gray-800">Category:</span> {book.genre}
            </div>
            <div className="text-gray-600">
              <span className="font-medium text-gray-800">ISBN No:</span> {book.isbn}
            </div>
            <div className="text-gray-600">
              <span className="font-medium text-gray-800">Edition:</span> {book.edition}
            </div>
          </div>

          {/* Pincode Check */}
          <div className="mt-8">
            <label className="block text-sm font-semibold text-gray-700">
              Check Availability
            </label>
            <div className="flex flex-wrap gap-3 mt-3">
              <input
                type="text"
                placeholder="Enter PinCode"
                className="px-4 py-2.5 border border-gray-300 rounded-full w-1/3 min-w-[180px] focus:ring-2 focus:ring-blue-400 outline-none transition-all"
                onChange={(e) => setPinCode(e.target.value)}
              />
              <button
                onClick={checkPinCode}
                className="px-6 py-2.5 bg-linear-to-r from-red-500 to-pink-600 text-white rounded-full shadow hover:opacity-90 transition-all"
                style={{borderRadius:"1.3rem"}}
              >
                Check
              </button>
            </div>
            <div className="mt-4">
              {showMessage && result.isAvailable && (
                <div className="text-green-600 font-medium">
                  ✅ Yes, Available in {result.city} — Delivery in {result.deliveryTime}
                </div>
              )}
              {showMessage && !result.isAvailable && (
                <div className="text-red-600 font-medium">❌ Not Available in this area</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;

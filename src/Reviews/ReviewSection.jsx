import { useEffect, useState } from "react";
import axios from "axios";

function ReviewSection() {
  const [reviews, setReviews] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    comment: "",
    rating: 0,
  });

  const fetchReviews = async () => {
    const res = await axios.get("http://localhost:4000/api/reviews/get");
    setReviews(res.data);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStarClick = (value) => {
    setFormData({ ...formData, rating: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:4000/api/reviews/create", formData);

    setFormData({ name: "", comment: "", rating: 0 });
    fetchReviews();
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">

      <h2 className="text-2xl font-bold text-center text-red-600 mb-6">
        Customer Reviews
      </h2>

      
      <div className="space-y-3 mb-6">

        {reviews.slice(0, 5).map((r, i) => (
          <div
            key={i}
            className="bg-white border rounded-lg p-3 shadow-sm flex gap-3"
          >

           
            <div className="w-9 h-9 rounded-full bg-red-600 text-white flex items-center justify-center text-sm font-bold">
              {r.name?.charAt(0).toUpperCase()}
            </div>

            <div className="flex-1">

              <div className="flex justify-between">
                <p className="font-semibold text-sm text-gray-800">
                  {r.name}
                </p>

                <span className="text-yellow-400 text-xs">
                  {"⭐".repeat(r.rating)}
                </span>
              </div>

              <p className="text-gray-600 text-xs mt-1">
                {r.comment}
              </p>

            </div>
          </div>
        ))}
      </div>

     
      <div className="bg-white border rounded-lg shadow-sm p-4">

        <h3 className="text-lg font-bold text-center text-red-600 mb-3">
          Add Review
        </h3>

        <form onSubmit={handleSubmit} className="space-y-3">

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-md p-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
            required
          />

          <textarea
            name="comment"
            placeholder="Write comment..."
            value={formData.comment}
            onChange={handleChange}
            className="w-full border rounded-md p-2 text-sm h-20 resize-none focus:ring-2 focus:ring-red-400 outline-none"
            required
          />

         
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => handleStarClick(star)}
                className={`cursor-pointer text-lg ${
                  star <= formData.rating
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
              >
                ★
              </span>
            ))}
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-500 text-white py-2 rounded-md text-sm font-semibold"
          >
            Submit
          </button>

        </form>

      </div>
    </div>
  );
}

export default ReviewSection;
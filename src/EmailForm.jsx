import { useState } from "react";

export default function EmailForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    alert("Form submitted successfully");
    setEmail("");
  };


  const handleChange = (e) => {
    setEmail(e.target.value);
    if (error) setError("");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Subscribe</h2>

        
        <input
          type="text"
          placeholder="Enter your email"
          value={email}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none ${
            error ? "border-red-500" : "border-gray-300"
          }`}
        />

        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

        
        <button
          type="submit"
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

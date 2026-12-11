import { useState, useEffect, useMemo, useRef } from "react";
import SearchBar from "./components/SearchBar";
import PostTable from "./components/PostTable";

function App() {

  const [data, setData] = useState([]);
  const [displayLimit, setDisplayLimit] = useState(20);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasFetched, setHasFetched] = useState(false);

  const searchRef = useRef(null);

  // Fetch API Data
  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=20"
      );

      if (!response.ok) throw new Error("Unable to fetch posts");

      const newData = await response.json();

      setData(newData);
      setHasFetched(true);

    } catch (error) {
      console.error("API Error:", error);
      setError(error.message);
      setHasFetched(true);

    } finally {
      setLoading(false);
      searchRef.current?.focus();
    }
  };

  // Focus search input on page load
  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  // Filter posts using useMemo
  const filteredData = useMemo(() => {
    return data
      .filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .slice(0, displayLimit);
  }, [data, searchTerm, displayLimit]);

  return (
    <div className="min-h-screen bg-slate-950 p-5 md:p-10">

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row justify-between items-center gap-5">

        <div>
          <p className="text-teal-400 uppercase tracking-widest text-sm font-semibold">
            Data Management
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-white">
            API Dashboard
          </h1>

          <p className="text-slate-400 mt-2">
            Manage, explore and search your posts
          </p>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl px-5 py-3">
          <p className="text-slate-400 text-xs uppercase">
            Connection
          </p>

          <p className={`font-semibold mt-1 ${
            loading ? "text-yellow-400" :
            error ? "text-red-400" :
            hasFetched ? "text-teal-400" : "text-slate-400"
          }`}>
            {loading ? "● Connecting..." :
             error ? "● Connection Failed" :
             hasFetched ? "● API Connected" : "● Not Connected"}
          </p>
        </div>

      </div>

      {/* Dashboard */}
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">

        {/* Heading and Buttons */}
        <div className="p-6 md:p-8 border-b">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                Posts Overview
              </h2>

              <p className="text-slate-500 text-sm mt-1">
                Browse and manage your API records
              </p>
            </div>

            <div className="flex flex-wrap gap-3">

              <button
                onClick={fetchData}
                disabled={loading}
                className="bg-teal-600 text-white px-5 py-2.5 rounded-lg hover:bg-teal-700 disabled:opacity-50"
              >
                {loading ? "Loading..." : "Show Data"}
              </button>

              <button
                onClick={() => {
                  setDisplayLimit(20);
                  setSearchTerm("");
                  fetchData();
                }}
                disabled={loading}
                className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
              >
                ↻ Refresh Data
              </button>

            </div>

          </div>

          {/* Search Component */}
          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            searchRef={searchRef}
          />

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 mt-5">

            <button
              onClick={() => setDisplayLimit(20)}
              className="bg-teal-600 text-white px-5 py-2.5 rounded-lg hover:bg-teal-700"
            >
              All Posts
            </button>

            <button
              onClick={() => setDisplayLimit(5)}
              className="bg-slate-700 text-white px-5 py-2.5 rounded-lg hover:bg-slate-800"
            >
              First 5
            </button>

            <button
              onClick={() => setDisplayLimit(0)}
              className="bg-orange-500 text-white px-5 py-2.5 rounded-lg hover:bg-orange-600"
            >
              Clear
            </button>

          </div>

        </div>

        {/* Loading and Error */}
        {loading && (
          <p className="text-center text-teal-600 py-8">
            Loading posts...
          </p>
        )}

        {error && (
          <p className="text-center text-red-600 py-8">
            {error}
          </p>
        )}

        {/* Table Component */}
        <PostTable
          posts={filteredData}
          loading={loading}
          hasFetched={hasFetched}
        />

        {/* Footer */}
        <div className="flex flex-col sm:flex-row justify-between gap-3 p-6 bg-slate-50 border-t">

          <p className="text-sm text-slate-500">
            Showing <strong>{filteredData.length}</strong> posts
          </p>

          <p className="text-sm font-semibold text-teal-700">
            Total Records: {data.length}
          </p>

        </div>

      </div>

      <p className="text-center text-slate-500 text-sm mt-7">
        API Data Dashboard | Built with React & Tailwind CSS
      </p>

    </div>
  );
}

export default App;
import { useState, useEffect } from "react";

export default function Home() {
  const [original, setOriginal] = useState("");
  const [links, setLinks] = useState([]);

  // Fetch all links
  const fetchLinks = async () => {
    const res = await fetch("/api/links");
    const data = await res.json();
    setLinks(data);
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  // Create short URL
  const handleShorten = async () => {
    if (!original) return alert("Enter URL first");

    const res = await fetch("/api/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ original }),
    });

    const data = await res.json();
    setOriginal("");
    fetchLinks();
  };

  // Delete URL
  const deleteLink = async (id) => {
    await fetch(`/api/delete/${id}`, {
      method: "DELETE",
    });
    fetchLinks();
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">TinyLink</h1>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter long URL"
          value={original}
          onChange={(e) => setOriginal(e.target.value)}
          className="flex-1 border p-2 rounded"
        />
        <button
          onClick={handleShorten}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Shorten
        </button>
      </div>

      <h2 className="text-xl font-semibold mt-8 mb-3">Your Links</h2>

      {links.map((link) => (
        <div
          key={link.id}
          className="p-4 border rounded mb-3 flex justify-between items-center"
        >
          <div>
            <p className="font-medium">{link.original}</p>
            <a
              href={`/${link.code}`}
              target="_blank"
              className="text-blue-600 underline"
            >
              localhost:3000/{link.code}
            </a>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() =>
                navigator.clipboard.writeText(
                  `http://localhost:3000/${link.code}`
                )
              }
              className="px-3 py-1 bg-gray-200 rounded"
            >
              Copy
            </button>

            <button
              onClick={() => deleteLink(link.id)}
              className="px-3 py-1 bg-red-500 text-white rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

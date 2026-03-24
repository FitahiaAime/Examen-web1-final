import { useState } from "react";

function Sidebar() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const videos = [
    {
      title: "Counter App with Pharo",
      youtubeId: "cdWNlGD_FzQ",
      thumbnail: "https://img.youtube.com/vi/cdWNlGD_FzQ/mqdefault.jpg",
      duration: "13:30",
    },
    {
      title: "Build a DSL with Pharo",
      youtubeId: "cfS4XP4bBEk",
      thumbnail: "https://img.youtube.com/vi/cfS4XP4bBEk/mqdefault.jpg",
      duration: "38:20",
    },
    {
      title: "My keyboard addiction",
      youtubeId: "Ut2aeuFc2KY",
      thumbnail: "https://img.youtube.com/vi/Ut2aeuFc2KY/mqdefault.jpg",
      duration: "03:01",
    },
  ];

  const archives = [
    { month: "January 2026", count: 2 },
    { month: "February 2026", count: 1 },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email) return;

    setSubscribed(true);
    setEmail("");
  };

  const openYouTubeVideo = (videoId) => {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, "_blank");
  };

  return (
    <aside className="w-full lg:w-72 shrink-0 mt-8 lg:mt-0">
      <div className="mb-8 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-[#a8a29e] flex items-center gap-3">
          <span className="inline-block w-6 h-0.5 bg-red-700"></span>
          Archives
        </h3>

        {archives.map((archive) => (
          <div
            key={archive.month}
            className="flex justify-between mb-2 text-xs sm:text-sm hover:bg-gray-50 p-2 rounded cursor-pointer transition-colors"
          >
            <span className="text-gray-700">{archive.month}</span>
            <span className="text-gray-400 bg-gray-100 px-2 rounded-full font-mono">
              {archive.count}
            </span>
          </div>
        ))}
      </div>

      <div className="mb-8 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-[#a8a29e] flex items-center gap-3">
          <span className="inline-block w-6 h-0.5 bg-red-700"></span>
          Newsletter
        </h3>

        <p className="text-xs sm:text-sm text-gray-600 mb-4 leading-relaxed">
          Get new articles straight to your inbox. No spam, ever.
        </p>

        {!subscribed ? (
          <form onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-200 rounded px-3 py-2 text-xs sm:text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition-all"
            />

            <button
              type="submit"
              className="w-full bg-red-700 hover:bg-red-800 text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest py-2.5 rounded shadow-sm transition-all active:scale-[0.98]"
            >
              Subscribe
            </button>
          </form>
        ) : (
          <p className="text-green-600 text-sm font-medium">
            You're in, talk soon ✉️
          </p>
        )}
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-[#a8a29e] flex items-center gap-3">
          <span className="inline-block w-6 h-0.5 bg-red-700"></span>
          On YouTube
        </h3>

        <div className="space-y-5">
          {videos.map((video, index) => (
            <div
              key={index}
              className="group cursor-pointer"
              onClick={() => openYouTubeVideo(video.youtubeId)}
            >
              <div className="relative rounded-xl overflow-hidden mb-2 aspect-video bg-gray-100 shadow-sm">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/320x180?text=Video+Preview";
                  }}
                />

                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all flex items-center justify-center">
                  <div className="w-10 h-10 bg-red-700 rounded-full flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all shadow-xl">
                    <svg
                      className="w-4 h-4 text-white fill-current ml-1"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                <span className="absolute bottom-1.5 right-1.5 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded backdrop-blur-sm">
                  {video.duration}
                </span>
              </div>

              <div className="px-1">
                <h4 className="text-xs font-bold text-gray-900 group-hover:text-red-700 transition-colors line-clamp-2 leading-snug mb-1">
                  {video.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        <a
          href="https://www.youtube.com/@TkTorah"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full text-center text-[10px] font-bold text-red-700 hover:text-red-800 tracking-widest block mt-6 pt-4 border-t border-gray-50 transition-colors"
        >
          VIEW ALL VIDEOS →
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;

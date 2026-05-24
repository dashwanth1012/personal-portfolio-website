const AVATARS = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan",
];

export default function SocialProof({ count = 14, label = "recruiters viewed this week" }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex -space-x-3">
        {AVATARS.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className="w-10 h-10 rounded-full border-2 border-[#050505] bg-zinc-800 object-cover"
          />
        ))}
        <div className="w-10 h-10 rounded-full border-2 border-[#050505] bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-white">
          +{count}
        </div>
      </div>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}

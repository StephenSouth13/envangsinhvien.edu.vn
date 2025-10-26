import Image from 'next/image';
import Link from 'next/link';
// ... existing code ...
// Định nghĩa kiểu dữ liệu cho props (TypeScript)
// Bạn có thể mở rộng khi có API
type CandidateCardProps = {
// ... existing code ...
};

export default function CandidateCard({ ... }: CandidateCardProps) {
  // Dữ liệu placeholder (layout tĩnh)
// ... existing code ...
  const imageUrl = 'https://placehold.co/400x400/dbeafe/333?text=MC+UEH'; // TODO: Thay bằng prop

  return (
    <div
// ... existing code ...
    >
      <Link href={`/thi-sinh/${slug}`} className="block relative">
        {/* Ảnh thí sinh (dáng vuông) */}
          <Image
            src={imageUrl}
            alt={name}
// ... existing code ...
          />
        </div>
        {/* SBD */}
      </Link>
      {/* Phần nội dung card */}
      <div className="p-4">
        <Link href={`/thi-sinh/${slug}`}>
// ... existing code ...
        </Link>
        <p className="text-gray-600 text-sm mb-3 h-10 overflow-hidden">
          {bio}
        </p>
// ... existing code ...
        <button className="w-full text-center font-bold text-white bg-gradient-to-r from-indigo-500 to-emerald-500 hover:from-indigo-600 hover:to-emerald-600 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">
          BÌNH CHỌN
        </button>
      </div>
    </div>
  );
}

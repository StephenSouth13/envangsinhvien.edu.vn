![alt text](image.png)

Dưới đây là cấu trúc file và thư mục được khuyến nghị cho dự án "MC UEH" của bạn, sử dụng Next.js App Router, TypeScript và Tailwind CSS.

Cấu trúc Thư mục Tổng quan

envangsinhvien-frontend/
├── app/                      # (Nơi chứa tất cả các trang/routes)
│   ├── (cac-trang)/          # (Group này để tổ chức, không ảnh hưởng URL)
│   │   ├── thi-sinh/
│   │   │   ├── [slug]/       # (Route động: /thi-sinh/nguyen-van-a)
│   │   │   │   ├── page.tsx      # (Trang Chi tiết 1 Thí sinh)
│   │   │   │   └── loading.tsx   # (Layout tải trang chi tiết)
│   │   │   ├── page.tsx          # (Trang Danh sách Thí sinh: /thi-sinh)
│   │   │   └── loading.tsx       # (Layout tải trang danh sách)
│   │   │
│   │   ├── dang-ky/
│   │   │   └── page.tsx          # (Trang Form Đăng ký: /dang-ky)
│   │   │
│   │   ├── tin-tuc/
│   │   │   ├── [slug]/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   │
│   │   └── lich-trinh/
│   │       └── page.tsx
│   │
│   ├── layout.tsx            # (LAYOUT GỐC: chứa <html>, <body>, Navbar, Footer)
│   ├── page.tsx              # (TRANG CHỦ: /)
│   ├── loading.tsx           # (Layout tải trang chung, fallback)
│   └── globals.css           # (File CSS/Tailwind chính của bạn)
│
├── components/               # (Các component "ngu" chỉ để hiển thị)
│   ├── Navbar.tsx            # (Menu chính - BẮT BUỘC 'use client')
│   ├── Footer.tsx            # (Chân trang - Server Component)
│   ├── CandidateCard.tsx     # (Thẻ 1 Thí sinh - Server Component)
│   ├── LoginModal.tsx        # (Modal đăng nhập - BẮT BUỘC 'use client')
│   └── (ui)/                 # (Thư mục cho các component nhỏ: Button, v.v.)
│       └── Button.tsx
│
├── lib/                      # (Nơi chứa logic, helper, API)
│   ├── wordpress.ts          # (RẤT QUAN TRỌNG: Chứa TẤT CẢ logic gọi API WP)
│   ├── types.ts              # (RẤT QUAN TRỌNG: Định nghĩa kiểu dữ liệu)
│   └── utils.ts              # (Các hàm tiện ích khác, ví dụ: format ngày)
│
├── public/                   # (Nơi chứa file tĩnh: logo, ảnh...)
│   ├── logo-ueh.png
│   └── placeholder-avatar.jpg
│
├── package.json
├── tailwind.config.ts        # (Cấu hình Tailwind)
└── tsconfig.json             # (Cấu hình TypeScript, định nghĩa path alias '@/')


Giải thích các file/thư mục quan trọng

app/: Đây là App Router của Next.js.

layout.tsx (Gốc): Là file quan trọng nhất, nó bọc toàn bộ ứng dụng. Đây là nơi bạn import globals.css, Navbar, Footer và định nghĩa <html>, <body>.

page.tsx (Gốc): Đây là trang chủ (/) của bạn.

app/thi-sinh/[slug]/page.tsx: Đây là route động. Next.js sẽ tự động tạo ra các trang /thi-sinh/nguyen-van-a, /thi-sinh/tran-thi-b... dựa trên slug bạn lấy từ CMS.

components/: Nơi chứa các component tái sử dụng.

Navbar.tsx và LoginModal.tsx: Phải là Client Component ('use client') vì chúng cần dùng useState (để mở/đóng menu, mở/đóng modal) và useEffect (để check scroll).

CandidateCard.tsx và Footer.tsx: Nên là Server Component (mặc định). Chúng chỉ nhận props (dữ liệu) và hiển thị, không cần state.

lib/: Đây là "bộ não" logic của bạn.

lib/types.ts: Vì bạn dùng TypeScript, bạn phải định nghĩa dữ liệu của mình.

// Ví dụ trong lib/types.ts
export interface Candidate {
  slug: string;
  title: string;
  sbd: string;
  bio: string;
  imageUrl: string;
  // ... thêm các trường ACF khác
}


lib/wordpress.ts: Đây là nơi "sạch" nhất để xử lý API. Thay vì gọi fetch lung tung trong các page.tsx, bạn sẽ gom hết vào đây.

// Ví dụ trong lib/wordpress.ts
import { Candidate } from './types';

const WP_API_URL = '...';

export async function getAllCandidates(): Promise<Candidate[]> {
  // Logic fetch GraphQL/REST để lấy TẤT CẢ thí sinh
  // ...
  // return data;
}

export async function getCandidateBySlug(slug: string): Promise<Candidate | null> {
  // Logic fetch GraphQL/REST để lấy MỘT thí sinh theo slug
  // ...
  // return data;
}


Kế hoạch hành động (Các bước làm)

Bước 1 (Dựng sườn): Tạo cấu trúc thư mục và các file rỗng như sơ đồ trên.

Bước 2 (Layout tĩnh): Code app/layout.tsx, components/Navbar.tsx, components/Footer.tsx với giao diện tĩnh (chưa cần useState).

Bước 3 (Định nghĩa): Định nghĩa các interface trong lib/types.ts dựa trên các CPT và ACF bạn đã tạo trong WordPress.

Bước 4 (Nối API): Viết các hàm fetch trong lib/wordpress.ts.

Bước 5 (Ráp Trang): Trong các file page.tsx (ví dụ app/thi-sinh/page.tsx), import các hàm từ lib/wordpress.ts để lấy dữ liệu và truyền vào các component (như CandidateCard).

Bước 6 (Client): Thêm 'use client' và useState cho Navbar.tsx và LoginModal.tsx để chúng hoạt động.
/**
 * Định nghĩa kiểu dữ liệu cho Thí sinh
 * Dựa trên CPT và ACF bạn tạo trong WordPress
 */
export interface Candidate {
  id: string;
  slug: string;
  title: { // Tên thí sinh
    rendered: string;
  };
  sbd: string; // (Trường ACF)
  bio_short: string; // (Trường ACF)
  bio_full: string; // (Trường ACF - chứa HTML)
  imageUrl: string; // (Ảnh đại diện - featured image)
  gallery: string[]; // (Trường ACF - Gallery)
  // ... Thêm các trường khác (khoa, ngày sinh, ...)
}

/**
 * Định nghĩa kiểu cho Nhà tài trợ
 */
export interface Partner {
  id: string;
  title: {
    rendered: string;
  };
  logoUrl: string; // (Trường ACF)
  website: string; // (Trường ACF)
}

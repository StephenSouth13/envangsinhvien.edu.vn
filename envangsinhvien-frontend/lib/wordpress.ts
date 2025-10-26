import { Candidate, Partner } from './types';

// *** THAY THẾ BẰNG URL WORDPRESS CỦA BẠN ***
// (Đảm bảo đã cài WPGraphQL và WPGQL ACF)
const WP_API_URL = process.env.NEXT_PUBLIC_WP_API_URL || "https://your-wordpress-site.com/graphql";

// Hàm fetch API (wrapper)
async function fetchAPI(query: string, { variables }: { variables?: Record<string, any> } = {}) {
  const headers = { 'Content-Type': 'application/json' };

  // TODO: Thêm logic Authentication (JWT/Application Password) nếu cần
  
  try {
    const res = await fetch(WP_API_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        query,
        variables,
      }),
      // Next.js 15+ tự động cache các fetch()
      // Thêm revalidate nếu bạn muốn dữ liệu tự cập nhật
      next: { revalidate: 60 }, // Revalidate mỗi 60 giây
    });

    const json = await res.json();
    
    if (json.errors) {
      console.error("Lỗi khi fetch API WordPress:", json.errors);
      throw new Error('Failed to fetch API');
    }
    
    return json.data;
  } catch (error) {
    console.error("Lỗi mạng hoặc server:", error);
    // Trả về null để trang có thể xử lý (ví dụ: hiển thị 404)
    return null; 
  }
}

// --- API cho Thí sinh ---

export async function getAllCandidates(): Promise<Candidate[]> {
  // TODO: Viết query GraphQL thật của bạn ở đây
  /*
  const data = await fetchAPI(`
    query GetAllCandidates {
      candidates(first: 100) {
        nodes {
          id
          slug
          title
          //... các trường ACF
        }
      }
    }
  `);
  return data?.candidates?.nodes || [];
  */
  
  // *** DỮ LIỆU GIẢ (STUB) ĐỂ DEMO LAYOUT ***
  // (Xóa đi khi bạn đã có API thật)
  console.warn("getAllCandidates đang dùng dữ liệu giả. Hãy kết nối API thật trong lib/wordpress.ts");
  return Promise.resolve([
    { id: '1', slug: 'nguyen-van-a', title: { rendered: 'Nguyễn Văn A' }, sbd: '001', bio_short: 'Sinh viên K48 - Khoa Quản trị', imageUrl: 'https://placehold.co/400x500/004AAD/FFFFFF?text=MC+A&font=montserrat', gallery: [], bio_full: '' },
    { id: '2', slug: 'tran-thi-b', title: { rendered: 'Trần Thị B' }, sbd: '002', bio_short: 'Sinh viên K47 - Khoa Tài chính', imageUrl: 'https://placehold.co/400x500/00693E/FFFFFF?text=MC+B&font=montserrat', gallery: [], bio_full: '' },
    { id: '3', slug: 'le-van-c', title: { rendered: 'Lê Văn C' }, sbd: '003', bio_short: 'Sinh viên K48 - Khoa Kế toán', imageUrl: 'https://placehold.co/400x500/FDB913/000000?text=MC+C&font=montserrat', gallery: [], bio_full: '' },
    { id: '4', slug: 'pham-thi-d', title: { rendered: 'Phạm Thị D' }, sbd: '004', bio_short: 'Sinh viên K46 - Khoa Luật', imageUrl: 'https://placehold.co/400x500/D0D0D0/000000?text=MC+D&font=montserrat', gallery: [], bio_full: '' },
  ]);
}

export async function getCandidateBySlug(slug: string): Promise<Candidate | null> {
  // TODO: Viết query GraphQL thật của bạn ở đây
  /*
  const data = await fetchAPI(`
    query GetCandidateBySlug($slug: ID!) {
      candidate(id: $slug, idType: SLUG) {
        id
        slug
        title
        // ... các trường ACF
        // gallery { nodes { mediaItemUrl } }
      }
    }
  `, { variables: { slug } });
  return data?.candidate || null;
  */

  // *** DỮ LIỆU GIẢ (STUB) ĐỂ DEMO LAYOUT ***
  console.warn(`getCandidateBySlug("${slug}") đang dùng dữ liệu giả.`);
  const allCandidates = await getAllCandidates();
  return Promise.resolve(allCandidates.find(c => c.slug === slug) || allCandidates[0]);
}

// --- API cho Nhà tài trợ ---

export async function getAllPartners(): Promise<Partner[]> {
  // TODO: Viết query GraphQL thật của bạn ở đây
  /*
  const data = await fetchAPI(`
    query GetAllPartners {
      partners(first: 50) {
        nodes {
          id
          title
          // ... acfFields { logoUrl, website }
        }
      }
    }
  `);
  return data?.partners?.nodes || [];
  */
  
  // *** DỮ LIỆU GIẢ (STUB) ĐỂ DEMO LAYOUT ***
  console.warn("getAllPartners đang dùng dữ liệu giả.");
  return Promise.resolve([
    { id: '1', title: { rendered: 'Nhà tài trợ 1' }, logoUrl: 'https://placehold.co/150x80/D0D0D0/999999?text=Logo+1', website: '#' },
    { id: '2', title: { rendered: 'Nhà tài trợ 2' }, logoUrl: 'https://placehold.co/150x80/D0D0D0/999999?text=Logo+2', website: '#' },
    { id: '3', title: { rendered: 'Nhà tài trợ 3' }, logoUrl: 'https://placehold.co/150x80/D0D0D0/999999?text=Logo+3', website: '#' },
    { id: '4', title: { rendered: 'Nhà tài trợ 4' }, logoUrl: 'https://placehold.co/150x80/D0D0D0/999999?text=Logo+4', website: '#' },
  ]);
}

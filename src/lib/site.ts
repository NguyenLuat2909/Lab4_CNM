const fallbackUrl = "http://localhost:3000";
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = rawUrl && URL.canParse(rawUrl) ? rawUrl : fallbackUrl;
export const SITE_OWNER_NAME = "Nguyễn Thị Luật";
export const SITE_STUDENT_ID = "2212412";
export const SITE_NAME = `${SITE_OWNER_NAME} Blog`;
export const SITE_DESCRIPTION =
  `Blog cá nhân của ${SITE_OWNER_NAME} (MSSV: ${SITE_STUDENT_ID}), được xây dựng với Next.js 16 và Supabase.`;

export function getSiteOrigin() {
  return new URL(SITE_URL);
}

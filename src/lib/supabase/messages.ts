export const SUPABASE_SETUP_REQUIRED_MESSAGE =
  "Project Supabase mới chưa được khởi tạo đầy đủ. Hãy chạy file supabase.sql trong SQL Editor để tạo bảng, policy, bucket và trigger cần thiết.";

export function toSupabaseUserMessage(rawMessage: string) {
  const message = rawMessage.toLowerCase();

  if (
    message.includes("pgrst205") ||
    message.includes("schema cache") ||
    message.includes("could not find the table") ||
    message.includes("could not find the function") ||
    message.includes("relation \"public.") ||
    message.includes("function public.")
  ) {
    return SUPABASE_SETUP_REQUIRED_MESSAGE;
  }

  return rawMessage;
}
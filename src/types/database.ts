// Supabase の DB 型定義。
// 本来は `npm run db:types` で自動生成するファイル。手で編集しないこと。
// （初期状態は supabase/migrations の内容に合わせた暫定版。Supabase プロジェクト作成後に再生成する）

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      entries: {
        Row: {
          body: string;
          created_at: string;
          id: string;
        };
        Insert: {
          body: string;
          created_at?: string;
          id?: string;
        };
        Update: {
          body?: string;
          created_at?: string;
          id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

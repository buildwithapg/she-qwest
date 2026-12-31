export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      quest_answers: {
        Row: {
          option: number
          player_id: string
          question_index: number
          xp: number
        }
        ComputedFields: never
        Insert: {
          option: number
          player_id: string
          question_index: number
          xp: number
        }
        Update: {
          option?: number
          player_id?: string
          question_index?: number
          xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "quest_answers_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "quest_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quest_answers_question_index_fkey"
            columns: ["question_index"]
            isOneToOne: false
            referencedRelation: "quest_questions"
            referencedColumns: ["question_index"]
          },
        ]
      }
      quest_players: {
        Row: {
          avatar: number
          id: string
          joined_at: string
          nickname: string
          room_id: string
          token: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          avatar: number
          id?: string
          joined_at?: string
          nickname: string
          room_id: string
          token?: string
          xp?: number
        }
        Update: {
          avatar?: number
          id?: string
          joined_at?: string
          nickname?: string
          room_id?: string
          token?: string
          xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "quest_players_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "quest_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      quest_questions: {
        Row: {
          correct_option: number
          explanation: string
          mission: number
          options: NonNullable<Json>
          prompt: string
          question_index: number
        }
        ComputedFields: never
        Insert: {
          correct_option: number
          explanation: string
          mission: number
          options: NonNullable<Json>
          prompt: string
          question_index: number
        }
        Update: {
          correct_option?: number
          explanation?: string
          mission?: number
          options?: NonNullable<Json>
          prompt?: string
          question_index?: number
        }
        Relationships: []
      }
      quest_room_keys: {
        Row: {
          code: string
          host_token: string
          room_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          host_token?: string
          room_id: string
        }
        Update: {
          code?: string
          host_token?: string
          room_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quest_room_keys_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: true
            referencedRelation: "quest_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      quest_rooms: {
        Row: {
          created_at: string
          deadline: string | null
          id: string
          question_index: number
          remaining_seconds: number
          revision: number
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deadline?: string | null
          id?: string
          question_index?: number
          remaining_seconds?: number
          revision?: number
          status?: string
        }
        Update: {
          created_at?: string
          deadline?: string | null
          id?: string
          question_index?: number
          remaining_seconds?: number
          revision?: number
          status?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      quest_control: {
        Args: { p_action: string; p_room_id: string; p_token: string }
        Returns: undefined
      }
      quest_create_room: { Args: Record<PropertyKey, never>; Returns: Json }
      quest_join_room: {
        Args: { p_avatar: number; p_code: string; p_nickname: string }
        Returns: Json
      }
      quest_snapshot: {
        Args: { p_room_id: string; p_token: string }
        Returns: Json
      }
      quest_submit: {
        Args: {
          p_option: number
          p_question_index: number
          p_room_id: string
          p_token: string
        }
        Returns: number
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

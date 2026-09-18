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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      actors: {
        Row: {
          address: string | null
          budget_range: string | null
          city: string
          contact: Json
          created_at: string
          description: string
          focus_areas: string[]
          founded: number | null
          funding_types: Database["public"]["Enums"]["funding_type"][]
          id: string
          key_people: Json
          last_url_check_status: number | null
          last_url_checked_at: string | null
          last_verified_at: string | null
          latitude: number | null
          longitude: number | null
          name: string
          org_type: Database["public"]["Enums"]["org_type"]
          province: string
          resource_links: Json
          resources: Database["public"]["Enums"]["resource_type"][]
          sector: Database["public"]["Enums"]["sector_type"]
          stage: Database["public"]["Enums"]["venture_stage"] | null
          status: Database["public"]["Enums"]["org_status"]
          tags: string[]
          target_audience: Database["public"]["Enums"]["target_audience"][]
          updated_at: string
          url: string | null
        }
        Insert: {
          address?: string | null
          budget_range?: string | null
          city: string
          contact?: Json
          created_at?: string
          description?: string
          focus_areas?: string[]
          founded?: number | null
          funding_types?: Database["public"]["Enums"]["funding_type"][]
          id: string
          key_people?: Json
          last_url_check_status?: number | null
          last_url_checked_at?: string | null
          last_verified_at?: string | null
          latitude?: number | null
          longitude?: number | null
          name: string
          org_type?: Database["public"]["Enums"]["org_type"]
          province: string
          resource_links?: Json
          resources?: Database["public"]["Enums"]["resource_type"][]
          sector: Database["public"]["Enums"]["sector_type"]
          stage?: Database["public"]["Enums"]["venture_stage"] | null
          status?: Database["public"]["Enums"]["org_status"]
          tags?: string[]
          target_audience?: Database["public"]["Enums"]["target_audience"][]
          updated_at?: string
          url?: string | null
        }
        Update: {
          address?: string | null
          budget_range?: string | null
          city?: string
          contact?: Json
          created_at?: string
          description?: string
          focus_areas?: string[]
          founded?: number | null
          funding_types?: Database["public"]["Enums"]["funding_type"][]
          id?: string
          key_people?: Json
          last_url_check_status?: number | null
          last_url_checked_at?: string | null
          last_verified_at?: string | null
          latitude?: number | null
          longitude?: number | null
          name?: string
          org_type?: Database["public"]["Enums"]["org_type"]
          province?: string
          resource_links?: Json
          resources?: Database["public"]["Enums"]["resource_type"][]
          sector?: Database["public"]["Enums"]["sector_type"]
          stage?: Database["public"]["Enums"]["venture_stage"] | null
          status?: Database["public"]["Enums"]["org_status"]
          tags?: string[]
          target_audience?: Database["public"]["Enums"]["target_audience"][]
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      collective_signups: {
        Row: {
          created_at: string
          email: string
          focus_areas: string[] | null
          id: string
          name: string | null
          notes: string | null
          org_name: string | null
          province: string | null
          source: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string
          email: string
          focus_areas?: string[] | null
          id?: string
          name?: string | null
          notes?: string | null
          org_name?: string | null
          province?: string | null
          source?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          focus_areas?: string[] | null
          id?: string
          name?: string | null
          notes?: string | null
          org_name?: string | null
          province?: string | null
          source?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      relationships: {
        Row: {
          created_at: string
          id: string
          source_id: string
          target_id: string
          type: Database["public"]["Enums"]["relationship_type"]
        }
        Insert: {
          created_at?: string
          id?: string
          source_id: string
          target_id: string
          type: Database["public"]["Enums"]["relationship_type"]
        }
        Update: {
          created_at?: string
          id?: string
          source_id?: string
          target_id?: string
          type?: Database["public"]["Enums"]["relationship_type"]
        }
        Relationships: [
          {
            foreignKeyName: "relationships_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "actors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "relationships_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "actors"
            referencedColumns: ["id"]
          },
        ]
      }
      suggestions: {
        Row: {
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["suggestion_kind"]
          note: string | null
          payload: Json
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["suggestion_status"]
          submitted_by: string | null
          target_actor_id: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          kind: Database["public"]["Enums"]["suggestion_kind"]
          note?: string | null
          payload?: Json
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["suggestion_status"]
          submitted_by?: string | null
          target_actor_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["suggestion_kind"]
          note?: string | null
          payload?: Json
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["suggestion_status"]
          submitted_by?: string | null
          target_actor_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      funding_type:
        | "grants"
        | "earned_revenue"
        | "hybrid"
        | "government"
        | "corporate"
        | "philanthropy"
        | "investment"
      org_status: "active" | "inactive" | "evolved"
      org_type:
        | "organization"
        | "incubator"
        | "accelerator"
        | "conference"
        | "network"
        | "lab"
        | "fund"
        | "program"
      relationship_type:
        | "funds"
        | "supports"
        | "partners"
        | "governs"
        | "incubates"
        | "evolved_into"
      resource_type:
        | "funding"
        | "programs"
        | "events"
        | "reports"
        | "workspace"
        | "advisory"
        | "online_platform"
        | "curriculum"
      sector_type:
        | "support"
        | "government"
        | "funders"
        | "enterprise"
        | "academia"
      suggestion_kind:
        | "new_actor"
        | "edit_actor"
        | "new_relationship"
        | "delete_actor"
        | "broken_link"
        | "resource_link"
        | "coverage_gap"
        | "note"
      suggestion_status: "pending" | "approved" | "rejected"
      target_audience:
        | "general"
        | "women"
        | "black"
        | "indigenous"
        | "immigrant"
        | "youth"
        | "lgbtq"
        | "rural"
        | "francophone"
        | "disability"
        | "neurodivergent"
      venture_stage:
        | "idea"
        | "community"
        | "preseed"
        | "seed_a"
        | "seed_b"
        | "growth"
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
    Enums: {
      app_role: ["admin", "moderator", "user"],
      funding_type: [
        "grants",
        "earned_revenue",
        "hybrid",
        "government",
        "corporate",
        "philanthropy",
        "investment",
      ],
      org_status: ["active", "inactive", "evolved"],
      org_type: [
        "organization",
        "incubator",
        "accelerator",
        "conference",
        "network",
        "lab",
        "fund",
        "program",
      ],
      relationship_type: [
        "funds",
        "supports",
        "partners",
        "governs",
        "incubates",
        "evolved_into",
      ],
      resource_type: [
        "funding",
        "programs",
        "events",
        "reports",
        "workspace",
        "advisory",
        "online_platform",
        "curriculum",
      ],
      sector_type: [
        "support",
        "government",
        "funders",
        "enterprise",
        "academia",
      ],
      suggestion_kind: [
        "new_actor",
        "edit_actor",
        "new_relationship",
        "delete_actor",
        "broken_link",
        "resource_link",
        "coverage_gap",
        "note",
      ],
      suggestion_status: ["pending", "approved", "rejected"],
      target_audience: [
        "general",
        "women",
        "black",
        "indigenous",
        "immigrant",
        "youth",
        "lgbtq",
        "rural",
        "francophone",
        "disability",
        "neurodivergent",
      ],
      venture_stage: [
        "idea",
        "community",
        "preseed",
        "seed_a",
        "seed_b",
        "growth",
      ],
    },
  },
} as const

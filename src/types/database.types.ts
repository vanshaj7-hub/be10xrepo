export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = "student" | "recruiter" | "admin";
export type OpportunityType = "internship" | "full-time" | "freelance" | "hackathon";
export type LocationType = "remote" | "onsite" | "hybrid";
export type ApplicationStatus = "pending" | "reviewed" | "accepted" | "rejected" | "withdrawn";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          headline: string | null;
          bio: string | null;
          skills: string[];
          location: string | null;
          university: string | null;
          graduation_year: number | null;
          linkedin_url: string | null;
          github_url: string | null;
          portfolio_url: string | null;
          resume_url: string | null;
          role: UserRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          headline?: string | null;
          bio?: string | null;
          skills?: string[];
          location?: string | null;
          university?: string | null;
          graduation_year?: number | null;
          linkedin_url?: string | null;
          github_url?: string | null;
          portfolio_url?: string | null;
          resume_url?: string | null;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          headline?: string | null;
          bio?: string | null;
          skills?: string[];
          location?: string | null;
          university?: string | null;
          graduation_year?: number | null;
          linkedin_url?: string | null;
          github_url?: string | null;
          portfolio_url?: string | null;
          resume_url?: string | null;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      opportunities: {
        Row: {
          id: string;
          title: string;
          company: string;
          company_logo_url: string | null;
          description: string;
          type: OpportunityType;
          location: string | null;
          location_type: LocationType;
          salary_min: number | null;
          salary_max: number | null;
          currency: string | null;
          skills: string[];
          application_url: string | null;
          application_deadline: string | null;
          starts_at: string | null;
          ends_at: string | null;
          is_active: boolean;
          posted_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          company: string;
          company_logo_url?: string | null;
          description: string;
          type: OpportunityType;
          location?: string | null;
          location_type?: LocationType;
          salary_min?: number | null;
          salary_max?: number | null;
          currency?: string | null;
          skills?: string[];
          application_url?: string | null;
          application_deadline?: string | null;
          starts_at?: string | null;
          ends_at?: string | null;
          is_active?: boolean;
          posted_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          company?: string;
          company_logo_url?: string | null;
          description?: string;
          type?: OpportunityType;
          location?: string | null;
          location_type?: LocationType;
          salary_min?: number | null;
          salary_max?: number | null;
          currency?: string | null;
          skills?: string[];
          application_url?: string | null;
          application_deadline?: string | null;
          starts_at?: string | null;
          ends_at?: string | null;
          is_active?: boolean;
          posted_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "opportunities_posted_by_fkey";
            columns: ["posted_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      saved_opportunities: {
        Row: {
          id: string;
          user_id: string;
          opportunity_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          opportunity_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          opportunity_id?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "saved_opportunities_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "saved_opportunities_opportunity_id_fkey";
            columns: ["opportunity_id"];
            isOneToOne: false;
            referencedRelation: "opportunities";
            referencedColumns: ["id"];
          },
        ];
      };
      applications: {
        Row: {
          id: string;
          user_id: string;
          opportunity_id: string;
          status: ApplicationStatus;
          cover_letter: string | null;
          resume_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          opportunity_id: string;
          status?: ApplicationStatus;
          cover_letter?: string | null;
          resume_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          opportunity_id?: string;
          status?: ApplicationStatus;
          cover_letter?: string | null;
          resume_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "applications_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "applications_opportunity_id_fkey";
            columns: ["opportunity_id"];
            isOneToOne: false;
            referencedRelation: "opportunities";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      opportunity_type: OpportunityType;
      location_type: LocationType;
      application_status: ApplicationStatus;
    };
    CompositeTypes: Record<string, never>;
  };
}

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Opportunity = Database["public"]["Tables"]["opportunities"]["Row"];
export type SavedOpportunity = Database["public"]["Tables"]["saved_opportunities"]["Row"];
export type Application = Database["public"]["Tables"]["applications"]["Row"];

export type ApplicationWithOpportunity = Application & {
  opportunities: Opportunity | null;
};

export type SavedWithOpportunity = SavedOpportunity & {
  opportunities: Opportunity | null;
};

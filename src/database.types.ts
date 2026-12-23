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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      ai_logs: {
        Row: {
          component_key: string
          context: Json | null
          created_at: string
          error: string | null
          id: string
          model: string | null
          provider: string | null
          purpose: string
          request: Json | null
          response: Json | null
          source_node_key: string | null
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          component_key: string
          context?: Json | null
          created_at?: string
          error?: string | null
          id?: string
          model?: string | null
          provider?: string | null
          purpose: string
          request?: Json | null
          response?: Json | null
          source_node_key?: string | null
          status?: string
          user_id?: string | null
        }
        Update: {
          component_key?: string
          context?: Json | null
          created_at?: string
          error?: string | null
          id?: string
          model?: string | null
          provider?: string | null
          purpose?: string
          request?: Json | null
          response?: Json | null
          source_node_key?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_logs_source_node_key_fkey"
            columns: ["source_node_key"]
            isOneToOne: false
            referencedRelation: "program_nodes"
            referencedColumns: ["node_key"]
          },
        ]
      }
      content_comments: {
        Row: {
          body: string
          content_id: string
          created_at: string
          id: string
          parent_id: string | null
          response_type: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          content_id: string
          created_at?: string
          id?: string
          parent_id?: string | null
          response_type?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          body?: string
          content_id?: string
          created_at?: string
          id?: string
          parent_id?: string | null
          response_type?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_comments_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_comments_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "user_content"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_comments_parent_same_post_fk"
            columns: ["parent_id", "content_id"]
            isOneToOne: false
            referencedRelation: "content_comments"
            referencedColumns: ["id", "content_id"]
          },
        ]
      }
      content_reactions: {
        Row: {
          content_id: string
          created_at: string
          id: string
          reaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content_id: string
          created_at?: string
          id?: string
          reaction_type: string
          user_id: string
        }
        Update: {
          content_id?: string
          created_at?: string
          id?: string
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_reactions_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_reactions_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "user_content"
            referencedColumns: ["id"]
          },
        ]
      }
      content_reports: {
        Row: {
          comment_id: string | null
          content_id: string | null
          created_at: string
          details: string | null
          id: string
          reason: string
          reporter_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comment_id?: string | null
          content_id?: string | null
          created_at?: string
          details?: string | null
          id?: string
          reason: string
          reporter_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          comment_id?: string | null
          content_id?: string | null
          created_at?: string
          details?: string | null
          id?: string
          reason?: string
          reporter_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_reports_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "content_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_reports_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_reports_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "user_content"
            referencedColumns: ["id"]
          },
        ]
      }
      discounts: {
        Row: {
          code: string
          created_at: string
          discount_type: string
          id: string
          is_active: boolean | null
          metadata: Json | null
          offering_id: string | null
          usage_limit: number | null
          used_count: number | null
          valid_from: string | null
          valid_until: string | null
          value: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          discount_type: string
          id?: string
          is_active?: boolean | null
          metadata?: Json | null
          offering_id?: string | null
          usage_limit?: number | null
          used_count?: number | null
          valid_from?: string | null
          valid_until?: string | null
          value: number
        }
        Update: {
          code?: string
          created_at?: string
          discount_type?: string
          id?: string
          is_active?: boolean | null
          metadata?: Json | null
          offering_id?: string | null
          usage_limit?: number | null
          used_count?: number | null
          valid_from?: string | null
          valid_until?: string | null
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "discounts_offering_id_fkey"
            columns: ["offering_id"]
            isOneToOne: false
            referencedRelation: "offerings"
            referencedColumns: ["id"]
          },
        ]
      }
      experiments: {
        Row: {
          best_when: string
          category: string
          cost_estimate: string
          created_at: string
          heads_up: NonNullable<Json>
          id: string
          involves_people: boolean
          is_active: boolean
          key: string
          matching_rules: NonNullable<Json>
          metrics: NonNullable<Json>
          mission_key: string
          name: string
          one_line: string
          prep_checklist: NonNullable<Json>
          prompt_template: string | null
          resource_slug: string | null
          sort_order: number
          strong_signal_guide: string
          tells_you: string
          updated_at: string
          weak_signal_guide: string
        }
        ComputedFields: never
        Insert: {
          best_when: string
          category?: string
          cost_estimate: string
          created_at?: string
          heads_up?: NonNullable<Json>
          id?: string
          involves_people?: boolean
          is_active?: boolean
          key: string
          matching_rules?: NonNullable<Json>
          metrics?: NonNullable<Json>
          mission_key?: string
          name: string
          one_line: string
          prep_checklist?: NonNullable<Json>
          prompt_template?: string | null
          resource_slug?: string | null
          sort_order?: number
          strong_signal_guide: string
          tells_you: string
          updated_at?: string
          weak_signal_guide: string
        }
        Update: {
          best_when?: string
          category?: string
          cost_estimate?: string
          created_at?: string
          heads_up?: NonNullable<Json>
          id?: string
          involves_people?: boolean
          is_active?: boolean
          key?: string
          matching_rules?: NonNullable<Json>
          metrics?: NonNullable<Json>
          mission_key?: string
          name?: string
          one_line?: string
          prep_checklist?: NonNullable<Json>
          prompt_template?: string | null
          resource_slug?: string | null
          sort_order?: number
          strong_signal_guide?: string
          tells_you?: string
          updated_at?: string
          weak_signal_guide?: string
        }
        Relationships: []
      }
      observation_links: {
        Row: {
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          observation_id: string
          relationship: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          observation_id: string
          relationship?: string | null
        }
        Update: {
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          observation_id?: string
          relationship?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "observation_links_observation_id_fkey"
            columns: ["observation_id"]
            isOneToOne: false
            referencedRelation: "user_observations"
            referencedColumns: ["id"]
          },
        ]
      }
      offerings: {
        Row: {
          created_at: string
          currency: string | null
          description: string | null
          id: string
          is_active: boolean | null
          metadata: Json | null
          name: string
          price: number
          slug: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          metadata?: Json | null
          name: string
          price: number
          slug: string
          type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          metadata?: Json | null
          name?: string
          price?: number
          slug?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      program_node_resources: {
        Row: {
          created_at: string
          description: string | null
          format: string
          id: string
          is_internal: boolean | null
          mission_key: string | null
          node_key: string
          role: string
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          format: string
          id?: string
          is_internal?: boolean | null
          mission_key?: string | null
          node_key: string
          role: string
          title: string
          url: string
        }
        Update: {
          created_at?: string
          description?: string | null
          format?: string
          id?: string
          is_internal?: boolean | null
          mission_key?: string | null
          node_key?: string
          role?: string
          title?: string
          url?: string
        }
        Relationships: []
      }
      program_nodes: {
        Row: {
          component: string
          created_at: string
          dependencies: string[]
          description: string | null
          intent: string
          metadata: NonNullable<Json>
          mission_key: string
          node_key: string
          program_version: number
          prompt: string | null
          quest_key: string | null
          resources: NonNullable<Json>
          role: Database["public"]["Enums"]["program_node_role"]
          sequence: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          component: string
          created_at?: string
          dependencies?: string[]
          description?: string | null
          intent: string
          metadata?: NonNullable<Json>
          mission_key: string
          node_key: string
          program_version: number
          prompt?: string | null
          quest_key?: string | null
          resources?: NonNullable<Json>
          role: Database["public"]["Enums"]["program_node_role"]
          sequence: number
          title: string
          updated_at?: string
        }
        Update: {
          component?: string
          created_at?: string
          dependencies?: string[]
          description?: string | null
          intent?: string
          metadata?: NonNullable<Json>
          mission_key?: string
          node_key?: string
          program_version?: number
          prompt?: string | null
          quest_key?: string | null
          resources?: NonNullable<Json>
          role?: Database["public"]["Enums"]["program_node_role"]
          sequence?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_commitments: {
        Row: {
          created_at: string
          id: string
          metadata: NonNullable<Json>
          source_node_key: string | null
          statement: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          source_node_key?: string | null
          statement: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          source_node_key?: string | null
          statement?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_commitments_source_node_key_fkey"
            columns: ["source_node_key"]
            isOneToOne: false
            referencedRelation: "program_nodes"
            referencedColumns: ["node_key"]
          },
        ]
      }
      user_contacts: {
        Row: {
          contact_details: NonNullable<Json>
          context: Json | null
          created_at: string
          email: string | null
          id: string
          metadata: NonNullable<Json>
          name: string
          organization: string | null
          roles: string[]
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_details?: NonNullable<Json>
          context?: Json | null
          created_at?: string
          email?: string | null
          id?: string
          metadata?: NonNullable<Json>
          name: string
          organization?: string | null
          roles?: string[]
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          contact_details?: NonNullable<Json>
          context?: Json | null
          created_at?: string
          email?: string | null
          id?: string
          metadata?: NonNullable<Json>
          name?: string
          organization?: string | null
          roles?: string[]
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_content: {
        Row: {
          body: string
          category: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          post_intent: string | null
          published_at: string | null
          source_id: string | null
          source_type: string | null
          status: string
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          category?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          post_intent?: string | null
          published_at?: string | null
          source_id?: string | null
          source_type?: string | null
          status?: string
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          body?: string
          category?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          post_intent?: string | null
          published_at?: string | null
          source_id?: string | null
          source_type?: string | null
          status?: string
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_experiments: {
        Row: {
          completed_at: string | null
          created_at: string
          custom_metrics: NonNullable<Json>
          experiment_id: string | null
          experiment_key: string
          id: string
          mission_key: string
          opportunity_id: string | null
          pass_number: number
          previous_experiment_id: string | null
          project_id: string | null
          reflection: NonNullable<Json>
          results: NonNullable<Json>
          setup: NonNullable<Json>
          shared_content_id: string | null
          source_node_key: string | null
          started_at: string | null
          status: string
          threshold: NonNullable<Json>
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          custom_metrics?: NonNullable<Json>
          experiment_id?: string | null
          experiment_key: string
          id?: string
          mission_key?: string
          opportunity_id?: string | null
          pass_number?: number
          previous_experiment_id?: string | null
          project_id?: string | null
          reflection?: NonNullable<Json>
          results?: NonNullable<Json>
          setup?: NonNullable<Json>
          shared_content_id?: string | null
          source_node_key?: string | null
          started_at?: string | null
          status?: string
          threshold?: NonNullable<Json>
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          custom_metrics?: NonNullable<Json>
          experiment_id?: string | null
          experiment_key?: string
          id?: string
          mission_key?: string
          opportunity_id?: string | null
          pass_number?: number
          previous_experiment_id?: string | null
          project_id?: string | null
          reflection?: NonNullable<Json>
          results?: NonNullable<Json>
          setup?: NonNullable<Json>
          shared_content_id?: string | null
          source_node_key?: string | null
          started_at?: string | null
          status?: string
          threshold?: NonNullable<Json>
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_experiments_experiment_id_fkey"
            columns: ["experiment_id"]
            isOneToOne: false
            referencedRelation: "experiments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_experiments_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "user_opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_experiments_previous_experiment_id_fkey"
            columns: ["previous_experiment_id"]
            isOneToOne: false
            referencedRelation: "user_experiments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_experiments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "user_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_interactions: {
        Row: {
          contact_id: string | null
          created_at: string
          id: string
          interaction_at: string
          notes: string
          opportunity_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id?: string | null
          created_at?: string
          id?: string
          interaction_at?: string
          notes?: string
          opportunity_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          contact_id?: string | null
          created_at?: string
          id?: string
          interaction_at?: string
          notes?: string
          opportunity_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_interactions_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "user_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_interactions_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "user_opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      user_observations: {
        Row: {
          content: string
          context: string | null
          created_at: string
          domain: string | null
          focus: string | null
          id: string
          image_url: string | null
          metadata: NonNullable<Json>
          notes: string[]
          observed_at: string | null
          problem_details: NonNullable<Json>
          source_node_key: string | null
          title: string
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          context?: string | null
          created_at?: string
          domain?: string | null
          focus?: string | null
          id?: string
          image_url?: string | null
          metadata?: NonNullable<Json>
          notes?: string[]
          observed_at?: string | null
          problem_details?: NonNullable<Json>
          source_node_key?: string | null
          title: string
          type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          context?: string | null
          created_at?: string
          domain?: string | null
          focus?: string | null
          id?: string
          image_url?: string | null
          metadata?: NonNullable<Json>
          notes?: string[]
          observed_at?: string | null
          problem_details?: NonNullable<Json>
          source_node_key?: string | null
          title?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_observations_source_node_key_fkey"
            columns: ["source_node_key"]
            isOneToOne: false
            referencedRelation: "program_nodes"
            referencedColumns: ["node_key"]
          },
        ]
      }
      user_opportunities: {
        Row: {
          created_at: string
          customer: string | null
          customer_interaction_reflection: string | null
          description: string | null
          hypothesis: string | null
          id: string
          metadata: NonNullable<Json>
          problem: string | null
          problem_details: NonNullable<Json>
          problem_observation_source_id: string | null
          status: Database["public"]["Enums"]["opportunity_status"]
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer?: string | null
          customer_interaction_reflection?: string | null
          description?: string | null
          hypothesis?: string | null
          id?: string
          metadata?: NonNullable<Json>
          problem?: string | null
          problem_details?: NonNullable<Json>
          problem_observation_source_id?: string | null
          status?: Database["public"]["Enums"]["opportunity_status"]
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          customer?: string | null
          customer_interaction_reflection?: string | null
          description?: string | null
          hypothesis?: string | null
          id?: string
          metadata?: NonNullable<Json>
          problem?: string | null
          problem_details?: NonNullable<Json>
          problem_observation_source_id?: string | null
          status?: Database["public"]["Enums"]["opportunity_status"]
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_opportunities_problem_observation_source_fk"
            columns: ["problem_observation_source_id"]
            isOneToOne: false
            referencedRelation: "user_observations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_ops: {
        Row: {
          actions: NonNullable<Json>
          build_id: string | null
          content: NonNullable<Json>
          created_at: string
          domain: string
          founder_diagnosis: string | null
          horizon: string | null
          id: string
          project_id: string
          record_type: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actions?: NonNullable<Json>
          build_id?: string | null
          content?: NonNullable<Json>
          created_at?: string
          domain?: string
          founder_diagnosis?: string | null
          horizon?: string | null
          id?: string
          project_id: string
          record_type?: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          actions?: NonNullable<Json>
          build_id?: string | null
          content?: NonNullable<Json>
          created_at?: string
          domain?: string
          founder_diagnosis?: string | null
          horizon?: string | null
          id?: string
          project_id?: string
          record_type?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_ops_build_id_fkey"
            columns: ["build_id"]
            isOneToOne: false
            referencedRelation: "user_project_builds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_ops_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "user_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_ops_expenses: {
        Row: {
          amount: number
          category: string
          created_at: string
          expense_date: string
          id: string
          item: string
          project_id: string
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          created_at?: string
          expense_date?: string
          id?: string
          item: string
          project_id: string
          source?: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          expense_date?: string
          id?: string
          item?: string
          project_id?: string
          source?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_ops_expenses_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "user_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_ops_sales: {
        Row: {
          acquisition_channel: string | null
          created_at: string
          customer_name: string | null
          customer_segment: string | null
          direct_cost: number
          external_order_id: string | null
          gross_amount: number
          hours_spent: number
          id: string
          is_repeat: boolean
          notes: string | null
          order_date: string
          outcome_delivered: boolean
          project_id: string
          refund_amount: number
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acquisition_channel?: string | null
          created_at?: string
          customer_name?: string | null
          customer_segment?: string | null
          direct_cost?: number
          external_order_id?: string | null
          gross_amount?: number
          hours_spent?: number
          id?: string
          is_repeat?: boolean
          notes?: string | null
          order_date?: string
          outcome_delivered?: boolean
          project_id: string
          refund_amount?: number
          source?: string
          user_id: string
        }
        Update: {
          acquisition_channel?: string | null
          created_at?: string
          customer_name?: string | null
          customer_segment?: string | null
          direct_cost?: number
          external_order_id?: string | null
          gross_amount?: number
          hours_spent?: number
          id?: string
          is_repeat?: boolean
          notes?: string | null
          order_date?: string
          outcome_delivered?: boolean
          project_id?: string
          refund_amount?: number
          source?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_ops_sales_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "user_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_ops_traffic: {
        Row: {
          campaign_name: string | null
          channel_name: string
          channel_type: string
          created_at: string
          id: string
          impressions_or_footfall: number
          inquiries_or_leads: number
          period_end: string | null
          period_start: string
          project_id: string
          source: string
          spend: number
          user_id: string
          visits_or_engagements: number
        }
        ComputedFields: never
        Insert: {
          campaign_name?: string | null
          channel_name: string
          channel_type?: string
          created_at?: string
          id?: string
          impressions_or_footfall?: number
          inquiries_or_leads?: number
          period_end?: string | null
          period_start?: string
          project_id: string
          source?: string
          spend?: number
          user_id: string
          visits_or_engagements?: number
        }
        Update: {
          campaign_name?: string | null
          channel_name?: string
          channel_type?: string
          created_at?: string
          id?: string
          impressions_or_footfall?: number
          inquiries_or_leads?: number
          period_end?: string | null
          period_start?: string
          project_id?: string
          source?: string
          spend?: number
          user_id?: string
          visits_or_engagements?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_ops_traffic_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "user_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_profile: {
        Row: {
          age_group: string | null
          avatar_url: string | null
          bio: string | null
          city: string | null
          country: string | null
          created_at: string
          currency: string | null
          display_name: string | null
          gender: string | null
          id: string
          mobile_number: string | null
          shipping_address: Json | null
          social_links: NonNullable<Json>
          updated_at: string
          user_id: string
          username: string
          username_key: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          age_group?: string | null
          avatar_url?: string | null
          bio?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          currency?: string | null
          display_name?: string | null
          gender?: string | null
          id?: string
          mobile_number?: string | null
          shipping_address?: Json | null
          social_links?: NonNullable<Json>
          updated_at?: string
          user_id: string
          username: string
          username_key: string
          website_url?: string | null
        }
        Update: {
          age_group?: string | null
          avatar_url?: string | null
          bio?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          currency?: string | null
          display_name?: string | null
          gender?: string | null
          id?: string
          mobile_number?: string | null
          shipping_address?: Json | null
          social_links?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          username?: string
          username_key?: string
          website_url?: string | null
        }
        Relationships: []
      }
      user_program_context: {
        Row: {
          additional_assessment: Json | null
          capabilities: NonNullable<Json>
          constraints: NonNullable<Json>
          created_at: string
          desired_future: NonNullable<Json>
          experience: NonNullable<Json>
          fears: NonNullable<Json>
          id: string
          life_reflection: string | null
          motivations: NonNullable<Json>
          network_context: NonNullable<Json>
          perceived_barriers: NonNullable<Json>
          program_currency: string | null
          quit_conditions: NonNullable<Json>
          resources: NonNullable<Json>
          start_drive: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          additional_assessment?: Json | null
          capabilities?: NonNullable<Json>
          constraints?: NonNullable<Json>
          created_at?: string
          desired_future?: NonNullable<Json>
          experience?: NonNullable<Json>
          fears?: NonNullable<Json>
          id?: string
          life_reflection?: string | null
          motivations?: NonNullable<Json>
          network_context?: NonNullable<Json>
          perceived_barriers?: NonNullable<Json>
          program_currency?: string | null
          quit_conditions?: NonNullable<Json>
          resources?: NonNullable<Json>
          start_drive?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          additional_assessment?: Json | null
          capabilities?: NonNullable<Json>
          constraints?: NonNullable<Json>
          created_at?: string
          desired_future?: NonNullable<Json>
          experience?: NonNullable<Json>
          fears?: NonNullable<Json>
          id?: string
          life_reflection?: string | null
          motivations?: NonNullable<Json>
          network_context?: NonNullable<Json>
          perceived_barriers?: NonNullable<Json>
          program_currency?: string | null
          quit_conditions?: NonNullable<Json>
          resources?: NonNullable<Json>
          start_drive?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_program_state: {
        Row: {
          created_at: string
          current_node_key: string | null
          id: string
          program_version: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_node_key?: string | null
          id?: string
          program_version: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_node_key?: string | null
          id?: string
          program_version?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_program_state_current_node_key_fkey"
            columns: ["current_node_key"]
            isOneToOne: false
            referencedRelation: "program_nodes"
            referencedColumns: ["node_key"]
          },
        ]
      }
      user_progress: {
        Row: {
          completed_at: string
          created_at: string
          id: string
          node_key: string
          payload: NonNullable<Json>
          program_version: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          created_at?: string
          id?: string
          node_key: string
          payload?: NonNullable<Json>
          program_version: number
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string
          created_at?: string
          id?: string
          node_key?: string
          payload?: NonNullable<Json>
          program_version?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_progress_node_key_fkey"
            columns: ["node_key"]
            isOneToOne: false
            referencedRelation: "program_nodes"
            referencedColumns: ["node_key"]
          },
        ]
      }
      user_project_builds: {
        Row: {
          alpha_summary: NonNullable<Json>
          build_completed_at: string | null
          created_at: string
          id: string
          launch_summary: NonNullable<Json>
          launched_at: string | null
          offer_id: string | null
          project_id: string
          requirements: NonNullable<Json>
          status: string
          title: string
          tracking: NonNullable<Json>
          updated_at: string
          user_id: string
          version_label: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          alpha_summary?: NonNullable<Json>
          build_completed_at?: string | null
          created_at?: string
          id?: string
          launch_summary?: NonNullable<Json>
          launched_at?: string | null
          offer_id?: string | null
          project_id: string
          requirements?: NonNullable<Json>
          status?: string
          title: string
          tracking?: NonNullable<Json>
          updated_at?: string
          user_id: string
          version_label?: string
          version_number?: number
        }
        Update: {
          alpha_summary?: NonNullable<Json>
          build_completed_at?: string | null
          created_at?: string
          id?: string
          launch_summary?: NonNullable<Json>
          launched_at?: string | null
          offer_id?: string | null
          project_id?: string
          requirements?: NonNullable<Json>
          status?: string
          title?: string
          tracking?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          version_label?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_project_builds_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "user_project_offers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_project_builds_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "user_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_project_offers: {
        Row: {
          ask: string | null
          created_at: string
          description: string | null
          hook: string | null
          id: string
          metadata: NonNullable<Json>
          project_id: string
          promise: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ask?: string | null
          created_at?: string
          description?: string | null
          hook?: string | null
          id?: string
          metadata?: NonNullable<Json>
          project_id: string
          promise?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          ask?: string | null
          created_at?: string
          description?: string | null
          hook?: string | null
          id?: string
          metadata?: NonNullable<Json>
          project_id?: string
          promise?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_project_offers_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "user_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_projects: {
        Row: {
          active_build_id: string | null
          created_at: string
          description: string | null
          id: string
          metadata: NonNullable<Json>
          opportunity_id: string | null
          selected_offer_id: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active_build_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          metadata?: NonNullable<Json>
          opportunity_id?: string | null
          selected_offer_id?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          active_build_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          metadata?: NonNullable<Json>
          opportunity_id?: string | null
          selected_offer_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_projects_active_build_id_fkey"
            columns: ["active_build_id"]
            isOneToOne: false
            referencedRelation: "user_project_builds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_projects_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "user_opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_projects_selected_offer_fk"
            columns: ["selected_offer_id"]
            isOneToOne: false
            referencedRelation: "user_project_offers"
            referencedColumns: ["id"]
          },
        ]
      }
      user_subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          id: string
          metadata: Json | null
          offering_id: string
          provider: string | null
          provider_subscription_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          metadata?: Json | null
          offering_id: string
          provider?: string | null
          provider_subscription_id?: string | null
          status: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          metadata?: Json | null
          offering_id?: string
          provider?: string | null
          provider_subscription_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_subscriptions_offering_id_fkey"
            columns: ["offering_id"]
            isOneToOne: false
            referencedRelation: "offerings"
            referencedColumns: ["id"]
          },
        ]
      }
      user_tasks: {
        Row: {
          completed_at: string | null
          contact_id: string | null
          created_at: string
          description: string | null
          due_at: string | null
          id: string
          is_nudge_enabled: boolean
          metadata: NonNullable<Json>
          observation_id: string | null
          project_id: string | null
          source_node_key: string | null
          status: string
          task_type: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          id?: string
          is_nudge_enabled?: boolean
          metadata?: NonNullable<Json>
          observation_id?: string | null
          project_id?: string | null
          source_node_key?: string | null
          status?: string
          task_type?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          id?: string
          is_nudge_enabled?: boolean
          metadata?: NonNullable<Json>
          observation_id?: string | null
          project_id?: string | null
          source_node_key?: string | null
          status?: string
          task_type?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_tasks_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "user_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_tasks_observation_id_fkey"
            columns: ["observation_id"]
            isOneToOne: false
            referencedRelation: "user_observations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_tasks_source_node_key_fkey"
            columns: ["source_node_key"]
            isOneToOne: false
            referencedRelation: "program_nodes"
            referencedColumns: ["node_key"]
          },
        ]
      }
      user_transactions: {
        Row: {
          amount: number
          created_at: string
          currency: string
          discount_id: string | null
          id: string
          metadata: Json | null
          offering_id: string
          provider: string
          provider_transaction_id: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency: string
          discount_id?: string | null
          id?: string
          metadata?: Json | null
          offering_id: string
          provider: string
          provider_transaction_id?: string | null
          status: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          discount_id?: string | null
          id?: string
          metadata?: Json | null
          offering_id?: string
          provider?: string
          provider_transaction_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_transactions_discount_id_fkey"
            columns: ["discount_id"]
            isOneToOne: false
            referencedRelation: "discounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_transactions_offering_id_fkey"
            columns: ["offering_id"]
            isOneToOne: false
            referencedRelation: "offerings"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      forum_posts: {
        Row: {
          avatar_url: string | null
          body: string | null
          category: string | null
          city: string | null
          comment_count: number | null
          country: string | null
          created_at: string | null
          display_name: string | null
          id: string | null
          my_reaction: string | null
          post_intent: string | null
          published_at: string | null
          reaction_count: number | null
          title: string | null
          updated_at: string | null
          user_id: string | null
          username: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      user_profile_public: {
        Row: {
          avatar_url: string | null
          bio: string | null
          city: string | null
          country: string | null
          created_at: string | null
          currency: string | null
          display_name: string | null
          id: string | null
          social_links: Json | null
          updated_at: string | null
          user_id: string | null
          username: string | null
          username_key: string | null
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          currency?: string | null
          display_name?: string | null
          id?: string | null
          social_links?: Json | null
          updated_at?: string | null
          user_id?: string | null
          username?: string | null
          username_key?: string | null
          website_url?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          currency?: string | null
          display_name?: string | null
          id?: string | null
          social_links?: Json | null
          updated_at?: string | null
          user_id?: string | null
          username?: string | null
          username_key?: string | null
          website_url?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      complete_program_node: {
        Args: {
          p_next_node_key?: string
          p_node_key: string
          p_payload?: Json
          p_program_version: number
        }
        Returns: {
          completed: string[]
          current_node_key: string
          program_version: number
        }[]
      }
    }
    Enums: {
      content_status: "draft" | "published"
      opportunity_status: "added" | "archived" | "testing"
      program_node_role: "setup" | "investigation" | "reveal" | "action"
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
      content_status: ["draft", "published"],
      opportunity_status: ["added", "archived", "testing"],
      program_node_role: ["setup", "investigation", "reveal", "action"],
    },
  },
} as const

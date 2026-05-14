-- ============================================================
-- JAHBAZ AI Chatbot - Supabase Database Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. CHAT SESSIONS TABLE
-- Tracks each unique chat session (per browser/visit)
-- ============================================================
CREATE TABLE IF NOT EXISTS chat_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_token TEXT UNIQUE NOT NULL,  -- Browser fingerprint or generated token
    mode TEXT CHECK (mode IN ('text', 'voice')) DEFAULT 'text',
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_activity TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    ended_at TIMESTAMP WITH TIME ZONE,
    message_count INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    metadata JSONB DEFAULT '{}',  -- Browser info, referrer, etc.
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_chat_sessions_token ON chat_sessions(session_token);
CREATE INDEX IF NOT EXISTS idx_chat_sessions_active ON chat_sessions(is_active, last_activity);

-- Enable RLS
ALTER TABLE chat_sessions ENABLE ROW LEVEL SECURITY;

-- Allow anonymous read/write for chatbot (public access)
DROP POLICY IF EXISTS "Allow public access to chat_sessions" ON chat_sessions;
CREATE POLICY "Allow public access to chat_sessions"
    ON chat_sessions FOR ALL
    USING (true)
    WITH CHECK (true);

-- ============================================================
-- 2. CHAT MESSAGES TABLE
-- Stores all messages for conversation memory
-- ============================================================
CREATE TABLE IF NOT EXISTS chat_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
    role TEXT CHECK (role IN ('user', 'assistant', 'system')) NOT NULL,
    content TEXT NOT NULL,
    mode TEXT CHECK (mode IN ('text', 'voice')) DEFAULT 'text',
    tokens_used INTEGER DEFAULT 0,  -- Track token usage for cost
    response_time_ms INTEGER,  -- Track response latency
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_chat_messages_session ON chat_messages(session_id, created_at);
CREATE INDEX IF NOT EXISTS idx_chat_messages_role ON chat_messages(role);

-- Enable RLS
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

-- Allow public access
DROP POLICY IF EXISTS "Allow public access to chat_messages" ON chat_messages;
CREATE POLICY "Allow public access to chat_messages"
    ON chat_messages FOR ALL
    USING (true)
    WITH CHECK (true);

-- ============================================================
-- 3. KNOWLEDGE BASE TABLE (for RAG - future use)
-- Stores company information that can be retrieved
-- ============================================================
CREATE TABLE IF NOT EXISTS chatbot_knowledge (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category TEXT NOT NULL,  -- 'services', 'faq', 'portfolio', 'pricing', etc.
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    embedding VECTOR(1536),  -- For semantic search (requires pgvector extension)
    priority INTEGER DEFAULT 0,  -- Higher priority = more likely to be retrieved
    is_active BOOLEAN DEFAULT true,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_chatbot_knowledge_category ON chatbot_knowledge(category);
CREATE INDEX IF NOT EXISTS idx_chatbot_knowledge_active ON chatbot_knowledge(is_active);

-- Enable RLS
ALTER TABLE chatbot_knowledge ENABLE ROW LEVEL SECURITY;

-- Allow public read access
DROP POLICY IF EXISTS "Allow public read access to chatbot_knowledge" ON chatbot_knowledge;
CREATE POLICY "Allow public read access to chatbot_knowledge"
    ON chatbot_knowledge FOR SELECT
    USING (true);

-- ============================================================
-- 4. CHATBOT ANALYTICS TABLE
-- Track usage for monitoring and optimization
-- ============================================================
CREATE TABLE IF NOT EXISTS chatbot_analytics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES chat_sessions(id) ON DELETE SET NULL,
    event_type TEXT CHECK (event_type IN (
        'session_start', 'session_end', 
        'message_sent', 'message_received',
        'mode_switch', 'error', 'feedback'
    )) NOT NULL,
    event_data JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for time-based queries
CREATE INDEX IF NOT EXISTS idx_chatbot_analytics_time ON chatbot_analytics(created_at);
CREATE INDEX IF NOT EXISTS idx_chatbot_analytics_event ON chatbot_analytics(event_type);

-- Enable RLS
ALTER TABLE chatbot_analytics ENABLE ROW LEVEL SECURITY;

-- Allow public insert (for tracking)
DROP POLICY IF EXISTS "Allow public insert to chatbot_analytics" ON chatbot_analytics;
CREATE POLICY "Allow public insert to chatbot_analytics"
    ON chatbot_analytics FOR INSERT
    WITH CHECK (true);

-- ============================================================
-- 5. HELPER FUNCTIONS
-- ============================================================

-- Function to get or create a session
CREATE OR REPLACE FUNCTION get_or_create_chat_session(p_session_token TEXT)
RETURNS UUID
LANGUAGE plpgsql
AS $$
DECLARE
    v_session_id UUID;
BEGIN
    -- Try to find existing active session
    SELECT id INTO v_session_id
    FROM chat_sessions
    WHERE session_token = p_session_token
      AND is_active = true
      AND last_activity > NOW() - INTERVAL '30 minutes'
    ORDER BY last_activity DESC
    LIMIT 1;
    
    -- If not found, create new session
    IF v_session_id IS NULL THEN
        INSERT INTO chat_sessions (session_token)
        VALUES (p_session_token)
        RETURNING id INTO v_session_id;
    ELSE
        -- Update last activity
        UPDATE chat_sessions
        SET last_activity = NOW()
        WHERE id = v_session_id;
    END IF;
    
    RETURN v_session_id;
END;
$$;

-- Function to get conversation history
CREATE OR REPLACE FUNCTION get_conversation_history(
    p_session_id UUID,
    p_limit INTEGER DEFAULT 10
)
RETURNS TABLE (
    role TEXT,
    content TEXT,
    created_at TIMESTAMP WITH TIME ZONE
)
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT cm.role, cm.content, cm.created_at
    FROM chat_messages cm
    WHERE cm.session_id = p_session_id
    ORDER BY cm.created_at DESC
    LIMIT p_limit;
END;
$$;

-- Function to end a session
CREATE OR REPLACE FUNCTION end_chat_session(p_session_id UUID)
RETURNS VOID
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE chat_sessions
    SET 
        is_active = false,
        ended_at = NOW()
    WHERE id = p_session_id;
    
    -- Log analytics
    INSERT INTO chatbot_analytics (session_id, event_type, event_data)
    VALUES (p_session_id, 'session_end', 
        jsonb_build_object('ended_at', NOW())
    );
END;
$$;

-- ============================================================
-- 6. SEED INITIAL KNOWLEDGE BASE (Optional but recommended)
-- ============================================================
INSERT INTO chatbot_knowledge (category, title, content, priority) VALUES
('services', 'AI Agents Development', 'JAHBAZ AI specializes in building custom AI agents tailored to specific business needs. We create intelligent conversational agents, automation bots, and decision-support systems using cutting-edge AI technologies like LangChain, OpenAI, and custom fine-tuned models.', 10),
('services', 'Workflow Automation', 'We design and implement intelligent workflow automation systems that streamline operations. Our solutions integrate with existing tools and processes to reduce manual work, minimize errors, and increase efficiency by up to 70%.', 10),
('services', 'AI Applications', 'Full-stack AI-powered applications built with modern technologies including Next.js, React, Python, and cloud platforms. From concept to deployment, we deliver scalable, production-ready AI solutions.', 10),
('services', 'Mobile and Web Apps', 'Cross-platform development for web and mobile applications with AI integration. We use React Native, Flutter, and progressive web app technologies to deliver seamless user experiences.', 8),
('portfolio', 'AI Tutor Platform', 'An educational platform that transforms PDFs and documents into interactive learning experiences with AI-powered Q&A and personalized study guides.', 8),
('portfolio', 'AI Document Processing', 'Enterprise document processing system supporting 100+ languages with automatic translation, extraction, and analysis capabilities.', 8),
('portfolio', 'Delti-Q Queue Management', 'Smart queue management system with QR code integration, real-time updates, and AI-powered wait time predictions.', 7),
('faq', 'Project Timeline', 'Project timelines vary based on complexity and scope. Simple integrations may take 2-4 weeks, while complex AI systems typically require 2-4 months. For an accurate estimate, please contact us with your specific requirements.', 9),
('faq', 'Pricing', 'We provide custom quotes based on project requirements. Factors include complexity, timeline, and ongoing support needs. Please reach out to us for a personalized consultation and quote.', 9),
('faq', 'Technologies', 'We use a wide range of modern technologies including OpenAI, LangChain, Mastra, Next.js, React, Python, Supabase, and various cloud platforms. We choose the best tools for each specific project needs.', 7)
ON CONFLICT DO NOTHING;

-- ============================================================
-- DONE! Your chatbot database is ready.
-- ============================================================

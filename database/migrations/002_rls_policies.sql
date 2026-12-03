-- Row Level Security Policies for AASHRAY

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE design_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE design_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_designs ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

-- ============================================
-- PROFILES POLICIES
-- ============================================
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- ============================================
-- PROJECTS POLICIES
-- ============================================
CREATE POLICY "Users can view own projects" ON projects FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own projects" ON projects FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own projects" ON projects FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own projects" ON projects FOR DELETE USING (auth.uid() = user_id);

-- ============================================
-- PROJECT MEDIA POLICIES
-- ============================================
CREATE POLICY "Users can view own project media" ON project_media FOR SELECT USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = project_media.project_id AND projects.user_id = auth.uid())
);
CREATE POLICY "Users can insert own project media" ON project_media FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = project_media.project_id AND projects.user_id = auth.uid())
);
CREATE POLICY "Users can delete own project media" ON project_media FOR DELETE USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = project_media.project_id AND projects.user_id = auth.uid())
);

-- ============================================
-- DESIGN RESULTS POLICIES
-- ============================================
CREATE POLICY "Users can view own design results" ON design_results FOR SELECT USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = design_results.project_id AND projects.user_id = auth.uid())
);
CREATE POLICY "Users can insert own design results" ON design_results FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = design_results.project_id AND projects.user_id = auth.uid())
);

-- ============================================
-- SAVED DESIGNS POLICIES
-- ============================================
CREATE POLICY "Users can manage own saved designs" ON saved_designs FOR ALL USING (auth.uid() = user_id);

-- ============================================
-- CHAT POLICIES
-- ============================================
CREATE POLICY "Users can manage own chat sessions" ON chat_sessions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can view own chat messages" ON chat_messages FOR SELECT USING (
    EXISTS (SELECT 1 FROM chat_sessions WHERE chat_sessions.id = chat_messages.session_id AND chat_sessions.user_id = auth.uid())
);
CREATE POLICY "Users can insert own chat messages" ON chat_messages FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM chat_sessions WHERE chat_sessions.id = chat_messages.session_id AND chat_sessions.user_id = auth.uid())
);

-- ============================================
-- STORAGE BUCKET SETUP
-- ============================================
-- Run in Supabase Dashboard > Storage > New Bucket:
-- Bucket name: project-media
-- Public: false (private)

-- Storage policies (after creating bucket):
-- INSERT INTO storage.buckets (id, name, public) VALUES ('project-media', 'project-media', false);

CREATE POLICY "Users can upload own media" ON storage.objects FOR INSERT WITH CHECK (
    bucket_id = 'project-media' AND auth.uid()::text = (storage.foldername(name))[1]
);
CREATE POLICY "Users can view own media" ON storage.objects FOR SELECT USING (
    bucket_id = 'project-media' AND auth.uid()::text = (storage.foldername(name))[1]
);
CREATE POLICY "Users can delete own media" ON storage.objects FOR DELETE USING (
    bucket_id = 'project-media' AND auth.uid()::text = (storage.foldername(name))[1]
);

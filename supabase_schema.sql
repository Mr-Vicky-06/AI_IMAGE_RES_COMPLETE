-- Run this SQL in your Supabase SQL Editor

-- 1. Create Users Table
CREATE TABLE public.users (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Image History Table
CREATE TABLE public.image_history (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    cloudinary_url TEXT NOT NULL,
    mode TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Usage Limits Table (Free-Tier tracking)
CREATE TABLE public.usage_limits (
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE PRIMARY KEY,
    daily_count INTEGER DEFAULT 0 NOT NULL,
    last_reset DATE DEFAULT CURRENT_DATE NOT NULL
);

-- Enable RLS (Row Level Security)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.image_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_limits ENABLE ROW LEVEL SECURITY;

-- Create Policies
CREATE POLICY "Users can view their own profile." ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile." ON public.users FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view their own images." ON public.image_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own images." ON public.image_history FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own usage." ON public.usage_limits FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own usage." ON public.usage_limits FOR UPDATE USING (auth.uid() = user_id);

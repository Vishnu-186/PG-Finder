import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// Auth routes
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Create user in Supabase
    const { data: user, error } = await supabase.auth.signUp({
      email,
      password: hashedPassword,
      options: {
        data: {
          name
        }
      }
    });

    if (error) throw error;

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Sign in user
    const { data: { user }, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;

    res.json({ success: true, user });
  } catch (error) {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Property routes
app.post('/api/properties', async (req, res) => {
  try {
    const property = req.body;
    
    // Upload images to Supabase storage
    const { data: images, error: uploadError } = await supabase.storage
      .from('property-images')
      .upload(`${Date.now()}-${property.images[0].name}`, property.images[0]);

    if (uploadError) throw uploadError;

    // Save property data
    const { data, error } = await supabase
      .from('properties')
      .insert([{
        ...property,
        image_urls: images.map(img => img.publicURL),
        created_at: new Date()
      }]);

    if (error) throw error;

    res.json({ success: true, property: data[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/properties', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
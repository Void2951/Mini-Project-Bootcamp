import React, { useState } from 'react';
import { 
  Box, Paper, Typography, TextField, Button, Card, CardContent, 
  CardActions, Avatar, Chip, IconButton, Divider, Grid, MenuItem, Select, FormControl, InputLabel 
} from '@mui/material';
import { 
  ThumbUp as UpvoteIcon, ChatBubbleOutlined as CommentIcon, 
  Forum as ForumIcon, Send as SendIcon 
} from '@mui/icons-material';

// Mock Initial Data for a lively forum experience
const INITIAL_POSTS = [
  {
    id: 1,
    author: 'Alol',
    avatar: 'A',
    dept: 'CS',
    title: 'Is CS 202 with Dr. Grace Hopper as tough as they say?',
    content: 'Looking at the syllabus for Data Structures & Algos. Anyone have tips on handling the binary tree assignments? Should I pre-study over the weekend?',
    upvotes: 14,
    comments: 5,
    tag: 'Advice'
  },
  {
    id: 2,
    author: 'Rohan Sharma',
    avatar: 'R',
    dept: 'MATH',
    title: 'Calculus III Study Group forming for Midterm 1',
    content: 'We are meeting at the main library room 4B every Tuesday at 4 PM to crack Prof. Gauss’s practice sets. Bring coffee.',
    upvotes: 9,
    comments: 2,
    tag: 'Study Group'
  },
  {
    id: 3,
    author: 'Neha Patel',
    avatar: 'N',
    dept: 'PHYS',
    title: 'Quantum Physics Lab reports grading criteria',
    content: 'Just a heads up, Dr. Feynman is super strict about uncertainty calculations in the conclusions section. Don’t skip the error margins!',
    upvotes: 22,
    comments: 8,
    tag: 'Warning'
  }
];

export default function CourseForums() {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newDept, setNewDept] = useState('CS');
  const [newTag, setNewTag] = useState('General');

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const newPost = {
      id: Date.now(),
      author: 'You',
      avatar: 'Y',
      dept: newDept,
      title: newTitle,
      content: newContent,
      upvotes: 0,
      comments: 0,
      tag: newTag
    };

    setPosts([newPost, ...posts]);
    setNewTitle('');
    setNewContent('');
  };

  const handleUpvote = (id) => {
    setPosts(posts.map(post => post.id === id ? { ...post, upvotes: post.upvotes + 1 } : post));
  };

  return (
    <Grid container spacing={4}>
      {/* LEFT SIDE: CREATE A NEW CONVERSATION */}
      <Grid xs={12} md={4}>
        <Paper elevation={3} sx={{ p: 3, position: 'sticky', top: '24px' }}>
          <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <ForumIcon color="primary" /> Launch Discussion
          </Typography>
          <Box component="form" onSubmit={handleCreatePost} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Discussion Title"
              variant="outlined"
              size="small"
              fullWidth
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              required
            />
            <Grid container spacing={1.5}>
              <Grid xs={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Dept</InputLabel>
                  <Select value={newDept} label="Dept" onChange={(e) => setNewDept(e.target.value)}>
                    <MenuItem value="CS">CS</MenuItem>
                    <MenuItem value="MATH">MATH</MenuItem>
                    <MenuItem value="PHYS">PHYS</MenuItem>
                    <MenuItem value="HUM">HUM</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid xs={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Category</InputLabel>
                  <Select value={newTag} label="Category" onChange={(e) => setNewTag(e.target.value)}>
                    <MenuItem value="General">General</MenuItem>
                    <MenuItem value="Advice">Advice</MenuItem>
                    <MenuItem value="Study Group">Study Group</MenuItem>
                    <MenuItem value="Warning">Warning</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
            <TextField
              label="What's on your mind? Share details..."
              variant="outlined"
              multiline
              rows={4}
              fullWidth
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              required
            />
            <Button type="submit" variant="contained" endIcon={<SendIcon />} fullWidth>
              Post to Hub
            </Button>
          </Box>
        </Paper>
      </Grid>

      {/* RIGHT SIDE: FEED ARCHITECTURE LIST */}
      <Grid xs={12} md={8}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {posts.map((post) => (
            <Card key={post.id} elevation={1} sx={{ transition: 'all 0.2s', '&:hover': { boxShadow: 3 } }}>
              <CardContent>
                {/* HEADER ROW */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ bgcolor: 'secondary.main', width: 32, height: 32, fontSize: '0.9rem' }}>
                      {post.avatar}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" fontWeight="600">{post.author}</Typography>
                      <Typography variant="caption" color="text.secondary">Academic Community Member</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Chip label={post.dept} size="small" color="primary" variant="outlined" sx={{ fontWeight: 'bold' }} />
                    <Chip label={post.tag} size="small" color="secondary" sx={{ fontSize: '0.75rem' }} />
                  </Box>
                </Box>

                <Divider sx={{ my: 1 }} />

                {/* TEXT CONTENT BODY */}
                <Typography variant="h6" sx={{ fontSize: '1.1rem', fontWeight: '700', mt: 1.5, mb: 1 }}>
                  {post.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  {post.content}
                </Typography>
              </CardContent>

              {/* CARD FOOTER REACTIONS AREA */}
              <CardActions sx={{ px: 2, pb: 1.5, justifyContent: 'flex-start', gap: 2 }}>
                <Button 
                  size="small" 
                  startIcon={<UpvoteIcon />} 
                  onClick={() => handleUpvote(post.id)}
                  color="inherit"
                  sx={{ borderRadius: 4, '&:hover': { color: 'primary.main', bgcolor: 'action.hover' } }}
                >
                  {post.upvotes} Upvotes
                </Button>
                <Button 
                  size="small" 
                  startIcon={<CommentIcon />} 
                  color="inherit"
                  sx={{ borderRadius: 4 }}
                >
                  {post.comments} Comments
                </Button>
              </CardActions>
            </Card>
          ))}
        </Box>
      </Grid>
    </Grid>
  );
}
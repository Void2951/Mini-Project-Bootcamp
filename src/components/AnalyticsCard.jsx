import React from 'react';
import { Card, CardContent, Typography, Box, LinearProgress, Chip } from '@mui/material';
import { MenuBook as BookIcon, CheckCircle as SuccessIcon } from '@mui/icons-material';
import { MAX_CREDITS } from '../constants/courseData';

export default function AnalyticsCard({ totalCredits, courseCount }) {
  return (
    <Card elevation={3} sx={{ background: 'linear-gradient(135deg, rgba(79,70,229,0.1) 0%, rgba(6,182,212,0.1) 100%)', border: '1px solid', borderColor: 'primary.light' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>Semester Analytics</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mt: 2 }}>
          <Typography variant="h3" fontWeight={800} color="primary.main">{totalCredits}</Typography>
          <Typography variant="body2" color="text.secondary">/ {MAX_CREDITS} Max Allowed Credits</Typography>
        </Box>
        <Box sx={{ mt: 1.5, mb: 2 }}>
          <LinearProgress 
            variant="determinate" 
            value={(totalCredits / MAX_CREDITS) * 100} 
            color={totalCredits > 15 ? "warning" : "primary"}
            sx={{ height: 8, borderRadius: 4 }}
          />
        </Box>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip icon={<BookIcon />} label={`${courseCount} Courses Enrolled`} variant="outlined" size="small" />
          {totalCredits >= 12 && <Chip icon={<SuccessIcon />} color="success" label="Full-Time Status Registered" size="small" />}
        </Box>
      </CardContent>
    </Card>
  );
}
import React from 'react';
import { Paper, Typography, Box, Chip, Button } from '@mui/material';
import { Add as AddIcon, CheckCircle as SuccessIcon } from '@mui/icons-material';

export default function CourseCatalog({ catalog, enrolledCourses, onEnroll }) {
  return (
    <Paper elevation={1} sx={{ p: 2.5, maxHeight: '420px', overflowY: 'auto' }}>
      <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1.5 }}>
        Available Courses ({catalog.length})
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {catalog.map((course) => {
          const isEnrolled = enrolledCourses.some(c => c.id === course.id);
          return (
            <Box 
              key={course.id}
              sx={{
                p: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider',
                bgcolor: isEnrolled ? 'action.hover' : 'background.paper',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                transition: 'all 0.2s', '&:hover': { transform: 'translateY(-2px)', boxShadow: 1 }
              }}
            >
              <Box sx={{ maxWidth: '75%' }}>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mb: 0.5 }}>
                  <Typography variant="subtitle2" fontWeight="700">{course.code}</Typography>
                  <Chip label={`${course.credits} Cr.`} size="small" variant="outlined" sx={{ height: 20, fontSize: '0.7rem' }} />
                </Box>
                <Typography variant="body2" noWrap fontWeight="500">{course.title}</Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  {course.days.map(d => d.substring(0,3)).join('/')} | {course.start} - {course.end}
                </Typography>
              </Box>
              <Button 
                variant={isEnrolled ? "outlined" : "contained"} 
                size="small" 
                disabled={isEnrolled}
                onClick={() => onEnroll(course)}
                startIcon={isEnrolled ? <SuccessIcon /> : <AddIcon />}
                sx={{ minWidth: '90px' }}
              >
                {isEnrolled ? "Added" : "Enroll"}
              </Button>
            </Box>
          );
        })}
        {catalog.length === 0 && (
          <Typography variant="body2" color="text.secondary" align="center" sx={{ py: 4 }}>
            No results found matching system queries.
          </Typography>
        )}
      </Box>
    </Paper>
  );
}
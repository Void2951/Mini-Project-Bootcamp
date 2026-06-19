import React from 'react';
import { Paper, Typography, Box, Tooltip, IconButton } from '@mui/material';
import { Schedule as TimeIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { DAYS, START_HOUR, END_HOUR, HOUR_HEIGHT } from '../constants/courseData';
import { timeToMinutes } from '../utils/collisionEngine';

export default function TimetableMatrix({ enrolledCourses, onRemove }) {
  return (
    <Paper elevation={2} sx={{ p: 3, overflowX: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <TimeIcon color="primary" /> Interactive Master Schedule Matrix
      </Typography>

      <Box sx={{ minWidth: '750px', position: 'relative' }}>
        {/* UPPER DAYS HEADER */}
        <Box sx={{ display: 'grid', gridTemplateColumns: '80px repeat(5, 1fr)', textAlign: 'center', fontWeight: 'bold', pb: 1.5, borderBottom: '2px solid', borderColor: 'divider' }}>
          <Typography variant="body2" color="text.secondary">Time</Typography>
          {DAYS.map(day => (
            <Typography key={day} variant="body2" color="text.primary" fontWeight="600">{day}</Typography>
          ))}
        </Box>

        {/* CALENDAR ROW SHEET GRAPH MAP */}
        <Box sx={{ position: 'relative', height: `${(END_HOUR - START_HOUR) * HOUR_HEIGHT}px`, mt: 1 }}>
          
          {/* HORIZONTAL TIME DIVIDER BARS */}
          {Array.from({ length: END_HOUR - START_HOUR + 1 }).map((_, idx) => {
            const currentHour = START_HOUR + idx;
            const topPos = idx * HOUR_HEIGHT;
            const displayTime = currentHour > 12 ? `${currentHour - 12} PM` : currentHour === 12 ? '12 PM' : `${currentHour} AM`;

            return (
              <React.Fragment key={currentHour}>
                <Typography 
                  variant="caption" 
                  color="text.secondary" 
                  sx={{ position: 'absolute', top: `${topPos - 10}px`, left: 0, width: '70px', textAlign: 'right', pr: 1.5, userSelect: 'none' }}
                >
                  {displayTime}
                </Typography>
                <Box sx={{ position: 'absolute', top: `${topPos}px`, left: '80px', right: 0, borderTop: '1px solid', borderColor: 'action.hover', zIndex: 0 }} />
              </React.Fragment>
            );
          })}

          {/* CHRONOLOGICAL Absolute Card Mapping Coordinates */}
          {enrolledCourses.map((course) => {
            const startMins = timeToMinutes(course.start);
            const endMins = timeToMinutes(course.end);
            const durationMins = endMins - startMins;

            const topOffset = ((startMins - START_HOUR * 60) / 60) * HOUR_HEIGHT;
            const blockHeight = (durationMins / 60) * HOUR_HEIGHT;

            return course.days.map((day) => {
              const dayIdx = DAYS.indexOf(day);
              if (dayIdx === -1) return null;

              const leftPercent = `calc(80px + (${dayIdx} * (100% - 80px) / 5))`;
              const widthPercent = `calc((100% - 80px) / 5 - 6px)`;

              return (
                <Tooltip 
                  key={`${course.id}-${day}`} 
                  title={<div><strong>{course.title}</strong><br/>{course.prof}<br/>{course.start} - {course.end}</div>}
                  arrow
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      top: `${topOffset + 2}px`,
                      left: leftPercent,
                      width: widthPercent,
                      height: `${blockHeight - 4}px`,
                      bgcolor: course.color,
                      color: '#fff',
                      borderRadius: '6px',
                      p: 1,
                      overflow: 'hidden',
                      zIndex: 2,
                      boxShadow: 2,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      transition: 'all 0.2s',
                      '&:hover': { zIndex: 10, filter: 'brightness(1.1)', boxShadow: 4 }
                    }}
                  >
                    <Box>
                      <Typography variant="caption" sx={{ fontWeight: 'bold', display: 'block', lineHeight: 1.1, fontSize: '0.75rem' }}>
                        {course.code}
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.9, fontSize: '0.65rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.1 }}>
                        {course.title}
                      </Typography>
                    </Box>
                    
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 0.5 }}>
                      <Typography sx={{ fontSize: '0.65rem', opacity: 0.85 }}>
                        {course.start}
                      </Typography>
                      <IconButton 
                        size="small" 
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemove(course.id);
                        }}
                        sx={{ color: 'rgba(255,255,255,0.8)', p: 0.2, '&:hover': { color: '#ff1744' } }}
                      >
                        <DeleteIcon sx={{ fontSize: '0.9rem' }} />
                      </IconButton>
                    </Box>
                  </Box>
                </Tooltip>
              );
            });
          })}

        </Box>
      </Box>
    </Paper>
  );
}
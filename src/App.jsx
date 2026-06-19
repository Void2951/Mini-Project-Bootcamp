import React, { useState, useMemo, useEffect } from 'react';
import { 
  ThemeProvider, createTheme, CssBaseline, Box, Container, Grid, 
  Typography, IconButton, Avatar, Snackbar, Alert, Tabs, Tab 
} from '@mui/material';
import { 
  School as SchoolIcon, LightMode as LightModeIcon, 
  DarkMode as DarkModeIcon, CalendarMonth as CalendarIcon, Forum as ForumIcon 
} from '@mui/icons-material';

// Import Custom Modular Units
import { COURSE_CATALOG, MAX_CREDITS } from './constants/courseData';
import { checkCollision } from './utils/collisionEngine';
import AnalyticsCard from './components/AnalyticsCard';
import DiscoveryBrowser from './components/DiscoveryBrowser';
import CourseCatalog from './components/CourseCatalog';
import TimetableMatrix from './components/TimetableMatrix';
import CourseForums from './components/CourseForums'; // NEW HUB COMPONENT

export default function App() {
  // SYSTEM GENERAL CONFIG STATES
  const [darkMode, setDarkMode] = useState(true);
  const [currentTab, setCurrentTab] = useState(0); // 0 = Schedule, 1 = Forums
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'info' });

  // UPGRADE: LocalStorage State Initialization Hook Pipeline
  const [enrolledCourses, setEnrolledCourses] = useState(() => {
    const saved = localStorage.getItem('eduplan_enrolled');
    return saved ? JSON.parse(saved) : [];
  });

  // UPGRADE: Sync state shifts back down into storage layers 
  useEffect(() => {
    localStorage.setItem('eduplan_enrolled', JSON.stringify(enrolledCourses));
  }, [enrolledCourses]);

  // THEME ENGINE BUILD
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: { main: '#4f46e5' },
      secondary: { main: '#06b6d4' },
      background: {
        default: darkMode ? '#0f172a' : '#f8fafc',
        paper: darkMode ? '#1e293b' : '#ffffff',
      },
    },
    typography: {
      fontFamily: '"Plus Jakarta Sans", "Roboto", "Helvetica", "Arial", sans-serif',
      h5: { fontWeight: 700 },
      h6: { fontWeight: 600 },
    },
    shape: { borderRadius: 12 },
  });

  // MEMOIZED CALCULATION PIPELINES
  const filteredCatalog = useMemo(() => {
    return COURSE_CATALOG.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            course.code.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = selectedDept === 'ALL' || course.dept === selectedDept;
      return matchesSearch && matchesDept;
    });
  }, [searchQuery, selectedDept]);

  const totalCredits = useMemo(() => {
    return enrolledCourses.reduce((sum, course) => sum + course.credits, 0);
  }, [enrolledCourses]);

  // SYSTEM INTERACTION PROCESSORS
  const handleAddCourse = (course) => {
    if (enrolledCourses.find(c => c.id === course.id)) {
      setNotification({ open: true, message: `${course.code} is already in your schedule!`, severity: 'warning' });
      return;
    }
    if (totalCredits + course.credits > MAX_CREDITS) {
      setNotification({ open: true, message: `Credit cap limit hit! Cannot exceed ${MAX_CREDITS} credits.`, severity: 'error' });
      return;
    }
    for (const enrolled of enrolledCourses) {
      if (checkCollision(enrolled, course)) {
        setNotification({
          open: true,
          message: `Schedule Conflict! Overlaps with ${enrolled.code} (${enrolled.start} - ${enrolled.end})`,
          severity: 'error'
        });
        return;
      }
    }
    setEnrolledCourses([...enrolledCourses, course]);
    setNotification({ open: true, message: `Successfully enrolled in ${course.code}`, severity: 'success' });
  };

  const handleRemoveCourse = (courseId) => {
    setEnrolledCourses(enrolledCourses.filter(c => c.id !== courseId));
    setNotification({ open: true, message: 'Course removed from schedule', severity: 'info' });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', pb: 6 }}>
        
        {/* NAV HEADER SHELL */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.paper', py: 1.5, mb: 4, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <Container maxWidth="xl" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}><SchoolIcon /></Avatar>
              <Box>
                <Typography variant="h5" color="text.primary" sx={{ lineHeight: 1.2 }}>EduPlan Pro</Typography>
                <Typography variant="caption" color="text.secondary">Academic Semester Architect</Typography>
              </Box>
            </Box>

            {/* UPGRADE: PROFESSIONAL TAB INTERFACE NAVIGATION CONTROLLER */}
            <Tabs 
              value={currentTab} 
              onChange={(e, newValue) => setCurrentTab(newValue)}
              indicatorColor="primary"
              textColor="primary"
              sx={{ '& .MuiTab-root': { fontWeight: 'bold', px: 3, borderRadius: 2 } }}
            >
              <Tab icon={<CalendarIcon fontSize="small" />} iconPosition="start" label="Schedule Matrix" />
              <Tab icon={<ForumIcon fontSize="small" />} iconPosition="start" label="Student Forums" />
            </Tabs>

            <IconButton onClick={() => setDarkMode(!darkMode)} color="inherit" sx={{ border: '1px solid', borderColor: 'divider' }}>
              {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Container>
        </Box>

        {/* DASHBOARD RENDER LOGIC BY SELECTION TAB */}
        <Container maxWidth="xl">
          {currentTab === 0 ? (
           
       <Grid container spacing={4}>
  <Grid xs={12} lg={4} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
    <AnalyticsCard totalCredits={totalCredits} courseCount={Array.isArray(enrolledCourses) ? enrolledCourses.length : 0} />
    <DiscoveryBrowser searchQuery={searchQuery} setSearchQuery={setSearchQuery} selectedDept={selectedDept} setSelectedDept={setSelectedDept} />
    <CourseCatalog catalog={filteredCatalog} enrolledCourses={Array.isArray(enrolledCourses) ? enrolledCourses : []} onEnroll={handleAddCourse} />
  </Grid>
  
  <Grid xs={12} lg={8}>
    <TimetableMatrix enrolledCourses={Array.isArray(enrolledCourses) ? enrolledCourses : []} onRemove={handleRemoveCourse} />
  </Grid>
</Grid>
          ) : (
            /* ACTIVE FORUM COMPONENT INTEGRATION VIEW */
            <CourseForums />
          )}
        </Container>

        {/* FEEDBACK STATUS ALERT PORTALS */}
        <Snackbar
          open={notification.open}
          autoHideDuration={4000}
          onClose={() => setNotification({ ...notification, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert severity={notification.severity} variant="filled" onClose={() => setNotification({ ...notification, open: false })} sx={{ boxShadow: 4 }}>
            {notification.message}
          </Alert>
        </Snackbar>

      </Box>
    </ThemeProvider>
  );
}
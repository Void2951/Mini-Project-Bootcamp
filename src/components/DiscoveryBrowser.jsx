import React from 'react';
import { Paper, Typography, Box, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

export default function DiscoveryBrowser({ searchQuery, setSearchQuery, selectedDept, setSelectedDept }) {
  return (
    <Paper elevation={1} sx={{ p: 2.5 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>Course Discovery Browser</Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          fullWidth
          label="Search by title, keyword or code..."
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <FormControl fullWidth size="small">
          <InputLabel>Department Division Filter</InputLabel>
          <Select
            value={selectedDept}
            label="Department Division Filter"
            onChange={(e) => setSelectedDept(e.target.value)}
          >
            <MenuItem value="ALL">All Departments</MenuItem>
            <MenuItem value="CS">Computer Science</MenuItem>
            <MenuItem value="MATH">Mathematics</MenuItem>
            <MenuItem value="PHYS">Physics</MenuItem>
            <MenuItem value="HUM">Humanities</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Paper>
  );
}
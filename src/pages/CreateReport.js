import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

function CreateReport() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ color: '#111111', fontWeight: 700 }}>
        Create a Report
      </Typography>
      <Paper sx={{
        p: 3,
        backgroundColor: '#FFFFFF',
        border: '1px solid #5A5A5A',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
      }}>
        <Typography variant="body1" sx={{ color: '#5A5A5A' }}>
          This is the Create Report page. Here you can create custom financial reports.
          (Placeholder content - functionality to be implemented)
        </Typography>
      </Paper>
    </Box>
  );
}

export default CreateReport;

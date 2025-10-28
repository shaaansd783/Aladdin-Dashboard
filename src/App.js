// App.js

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Dashboard from './pages/Dashboard';
import Markets from './pages/Markets';
import Countries from './pages/Countries';
import Indicators from './pages/Indicators';
import Commodities from './pages/Commodities';
import Analytics from './pages/Analytics';
import AladdinAI from './pages/AladdinAI';
import CreateReport from './pages/CreateReport';
import Layout from './components/Layout';

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#00AEEF' },     // Sky Blue
    secondary: { main: '#14213D' },   // Oxford Blue
    background: {
      default: '#F5F5F5',             // White Smoke
      paper: '#FFFFFF',               // White Cards
    },
    text: {
      primary: '#111111',             // Jet Black (important)
      secondary: '#5A5A5A',
    },
  },
  typography: {
    fontFamily: [
      'Inter',
      'Poppins',
      'DM Sans',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    allVariants: {
      color: '#111111',               // Forces Jet Black text globally
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#F5F5F5',
          color: '#111111',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          color: '#111111',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: '#F5F5F5',
            color: '#111111',         // stays black even on hover
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          color: '#111111',           // Global text fix for all headings/texts
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          color: '#111111',
          border: '1px solid #E0E0E0',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: '#F5F5F5',
            color: '#111111',
          },
        },
      },
    },
    MuiTable: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          color: '#111111',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          color: '#111111',
          borderBottom: '1px solid #e0e0e0',
          '&:hover': {
            color: '#111111',
          },
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: '#F5F5F5',
          '& .MuiTableCell-root': {
            color: '#111111',
            fontWeight: 'bold',
          },
        },
      },
    },
  },
});

// (Keep your darkTheme exactly the same)
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#40E0D0' },
    secondary: { main: '#9333ea' },
    background: {
      default: '#0d1a12',
      paper: '#16211e',
    },
    text: {
      primary: '#e8fdf0',
      secondary: '#b0b0b0',
    },
  },
  typography: {
    fontFamily: [
      'Inter', 'Poppins', 'DM Sans', '-apple-system',
      'BlinkMacSystemFont', '"Segoe UI"', 'Roboto',
      '"Helvetica Neue"', 'Arial', 'sans-serif',
    ].join(','),
  },
});

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Router>
        <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/markets" element={<Markets />} />
            <Route path="/countries" element={<Countries />} />
            <Route path="/indicators" element={<Indicators />} />
            <Route path="/commodities" element={<Commodities />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/aladdin-ai" element={<AladdinAI />} />
            <Route path="/create-report" element={<CreateReport />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;

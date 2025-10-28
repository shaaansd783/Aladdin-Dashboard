// layout.js
import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import ChatIcon from '@mui/icons-material/Chat';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import DashboardIcon from '@mui/icons-material/Dashboard';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PublicIcon from '@mui/icons-material/Public';
import AssessmentIcon from '@mui/icons-material/Assessment';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import { useNavigate, useLocation } from 'react-router-dom';
import AnimatedBackground from './AnimatedBackground';

// --- CUSTOM THEME COLORS ---
const BACKGROUND_LIGHT = '#F5F5F5';
const BACKGROUND_DARK = '#0d1a12';
const ACCENT_BLUE = '#40E0D0';
const ACCENT_BLUE_HOVER = '#5fd98f';
const OXFORD_BLUE_LIGHT = '#FFFFFF';
const OXFORD_BLUE_DARK = '#0d1a12';
const TEXT_BLACK_LIGHT = '#000000';
const TEXT_BLACK_DARK = '#e8fdf0';
const STEEL_GRAY = '#b0b0b0';
const SHADOW_HOVER = '0 6px 18px rgba(64, 224, 208, 0.4)';

const AppBar = MuiAppBar;

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
  { text: 'Markets', icon: <TrendingUpIcon />, path: '/markets' },
  { text: 'Countries', icon: <PublicIcon />, path: '/countries' },
  { text: 'Indicators', icon: <AssessmentIcon />, path: '/indicators' },
  { text: 'Commodities', icon: <LocalOfferIcon />, path: '/commodities' },
  { text: 'Analytics/Forecast', icon: <AnalyticsIcon />, path: '/analytics' },
  { text: 'Aladdin AI', icon: <SmartToyIcon />, path: '/aladdin-ai' },
];

export default function Layout({ children, darkMode, setDarkMode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');

  const isActive = (path) => {
    if (location.pathname === path) return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const BACKGROUND = darkMode ? BACKGROUND_DARK : BACKGROUND_LIGHT;
  const OXFORD_BLUE = darkMode ? OXFORD_BLUE_DARK : OXFORD_BLUE_LIGHT;
  const TEXT_BLACK = darkMode ? TEXT_BLACK_DARK : TEXT_BLACK_LIGHT;

  return (
  <Box sx={{ display: "flex", backgroundColor: "transparent" }}>
    <AnimatedBackground darkMode={darkMode} />
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, background: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.3) 100%)' }} />

      <CssBaseline />

      {/* --- HEADER BAR --- */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: 10,
          left: '80px',
          width: 'calc(100% - 80px)',
          backgroundColor: OXFORD_BLUE,
          boxShadow: `0 4px 20px rgba(0, 0, 0, 0.3), 0 0 20px ${ACCENT_BLUE}1A`,
          borderBottom: '1px solid #e0e0e0',
        }}
      >
        <Toolbar
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            minHeight: '64px',
            px: 2,
            '&:hover': {
              backgroundColor: `${ACCENT_BLUE}05`,
              transition: 'background-color 0.3s ease',
            },
          }}
        >
          {/* LEFT SECTION */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Typography
              variant="h4"
              sx={{
                color: TEXT_BLACK,
                fontWeight: 700,
                fontFamily: 'balomeaa',
                textShadow: darkMode ? `2px 2px 4px ${ACCENT_BLUE}80` : 'none',
                fontSize: '2rem',
                mr: 2,
              }}
            >
              Aladdin AI
            </Typography>

            <TextField
              placeholder="Search term"
              variant="outlined"
              size="small"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{
                width: '300px',
                '& .MuiOutlinedInput-root': {
                  backgroundColor: darkMode
                    ? 'rgba(255,255,255,0.1)'
                    : 'rgba(255,255,255,0.9)',
                  borderRadius: '25px',
                  '& fieldset': { borderColor: '#e0e0e0' },
                  '&:hover fieldset': { borderColor: ACCENT_BLUE },
                  '&.Mui-focused fieldset': { borderColor: ACCENT_BLUE },
                  '& input': { color: TEXT_BLACK },
                },
              }}
              InputProps={{
                startAdornment: <SearchIcon sx={{ color: STEEL_GRAY, mr: 1 }} />,
              }}
            />

            <Button
              variant="contained"
              onClick={() => navigate('/create-report')}
              sx={{
                backgroundColor: ACCENT_BLUE,
                color: '#000',
                borderRadius: '20px',
                px: 3,
                py: 1,
                fontFamily: 'accent',
                '&:hover': {
                  backgroundColor: ACCENT_BLUE_HOVER,
                  transform: 'translateY(-1px)',
                  boxShadow: SHADOW_HOVER,
                },
                transition: 'all 0.3s ease',
              }}
            >
              + Create a Report
            </Button>
          </div>

          {/* RIGHT SECTION */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Button
              variant="outlined"
              startIcon={<ChatIcon />}
              sx={{
                color: TEXT_BLACK,
                borderColor: darkMode
                  ? 'rgba(255,255,255,0.5)'
                  : 'rgba(0,0,0,0.5)',
                borderRadius: '20px',
                px: 2,
                py: 1,
                textTransform: 'none',
                '&:hover': {
                  borderColor: ACCENT_BLUE,
                  backgroundColor: `${ACCENT_BLUE}10`,
                  transform: 'translateY(-1px)',
                  boxShadow: `0 4px 12px ${ACCENT_BLUE}20`,
                },
                transition: 'all 0.3s ease',
              }}
            >
              Wish to know about
            </Button>

            <Typography variant="body1" sx={{ color: TEXT_BLACK, fontWeight: 'bold' }}>
              {darkMode ? 'DARK' : 'LIGHT'}
            </Typography>

            <Switch
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked': {
                  color: ACCENT_BLUE,
                  '&:hover': { backgroundColor: `${ACCENT_BLUE}20` },
                },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                  backgroundColor: ACCENT_BLUE,
                },
              }}
            />

            <Avatar
              sx={{
                width: 40,
                height: 40,
                backgroundColor: ACCENT_BLUE,
                color: 'white',
                '&:hover': {
                  transform: 'scale(1.1)',
                  boxShadow: SHADOW_HOVER,
                },
                transition: 'all 0.3s ease',
              }}
            >
              <PersonIcon />
            </Avatar>
          </div>
        </Toolbar>
      </AppBar>

      {/* --- SIDEBAR --- */}
      <nav
        className={`fixed top-0 left-0 h-screen w-20 p-4 flex flex-col items-center space-y-4 shadow-lg ${
          darkMode ? 'bg-gray-900' : 'bg-gray-100'
        }`}
        style={{ zIndex: 2 }}
      >
        <div className="flex flex-col items-center mb-6">
          <img
            src="https://img.icons8.com/color/96/000000/magic-lamp.png"
            alt="Aladdin Lamp"
            className="w-8 h-8 animate-pulse-glow"
          />
        </div>

        <div className="flex flex-col items-center space-y-2">
          {menuItems.slice(0, 6).map((item) => (
            <Tooltip key={item.text} title={item.text} placement="right" arrow>
              <div
                onClick={() => navigate(item.path)}
                className={`p-3 rounded-full cursor-pointer transition-all duration-200 border border-transparent hover:border-teal-400 hover:scale-110 ${
                  isActive(item.path)
                    ? 'bg-teal-600 text-white'
                    : darkMode
                    ? 'text-teal-400'
                    : 'text-teal-600'
                }`}
              >
                {item.icon}
              </div>
            </Tooltip>
          ))}
        </div>

        <div className="flex-grow" />

        <Tooltip title={menuItems[6].text} placement="right" arrow>
          <div
            onClick={() => navigate(menuItems[6].path)}
            className={`p-3 rounded-full cursor-pointer transition-all duration-200 border border-transparent hover:border-teal-400 hover:scale-110 ${
              isActive(menuItems[6].path)
                ? 'bg-teal-600 text-white'
                : darkMode
                ? 'text-teal-400'
                : 'text-teal-600'
            }`}
          >
            {menuItems[6].icon}
          </div>
        </Tooltip>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <Box
        component="main"
        sx={{
          position: 'relative',
          zIndex: 5,
          flexGrow: 1,
          p: 3,
          color: TEXT_BLACK,
          minHeight: '100vh',
          ml: '80px',
          pt: '80px',
          transition: 'all 0.4s ease',
          backgroundColor: BACKGROUND,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

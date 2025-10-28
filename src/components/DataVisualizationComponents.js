import React from 'react';
import {
  Card, CardContent, Typography, Box, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper
} from '@mui/material';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area,
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';

// --- CUSTOM THEME COLORS ---
const ACCENT_PURPLE = '#8A2BE2';
const ACCENT_TEAL = '#00C5CD';
// --- END CUSTOM THEME COLORS ---

// Stat Card Component
export const StatCard = ({ title, value, unit, change, changePercent, icon: Icon, isPositive }) => {
  return (
    <Card sx={{
      backgroundColor: '#16211e',
      border: '1px solid #2e403d',
      borderRadius: '12px',
      height: '100%',
      '&:hover': {
        boxShadow: `0 0 20px ${ACCENT_PURPLE}4D`,
        border: `1px solid ${ACCENT_PURPLE}`
      }
    }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography sx={{ color: '#94a69c', fontSize: '0.9rem', fontWeight: 600 }}>
            {title}
          </Typography>
          {Icon && <Icon sx={{ color: ACCENT_PURPLE }} />}
        </Box>
        <Typography sx={{ color: '#e8fdf0', fontSize: '1.8rem', fontWeight: 700, mb: 1 }}>
          {value}<span style={{ fontSize: '1rem', marginLeft: '4px' }}>{unit}</span>
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography
            sx={{
              color: isPositive ? ACCENT_PURPLE : '#ff6b6b',
              fontSize: '0.9rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 0.5
            }}
          >
            {isPositive ? '▲' : '▼'} {changePercent}%
          </Typography>
          <Typography sx={{ color: '#94a69c', fontSize: '0.8rem' }}>
            {change}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

// Line Chart Component
export const LineChartComponent = ({ title, data, dataKey, xAxisKey, height = 300 }) => {
  return (
    <Card sx={{
      backgroundColor: '#16211e',
      border: '1px solid #2e403d',
      borderRadius: '12px',
      height: '100%'
    }}>
      <CardContent>
        <Typography sx={{ color: '#e8fdf0', fontSize: '1.1rem', fontWeight: 600, mb: 2 }}>
          {title}
        </Typography>
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2e403d" />
            <XAxis dataKey={xAxisKey} stroke="#94a69c" />
            <YAxis stroke="#94a69c" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0d1a12',
                border: '1px solid #2e403d',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke={ACCENT_PURPLE}
              strokeWidth={2}
              dot={{ stroke: ACCENT_PURPLE, strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: ACCENT_PURPLE }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

// Bar Chart Component
export const BarChartComponent = ({ title, data, dataKey, xAxisKey, height = 300 }) => {
  return (
    <Card sx={{
      backgroundColor: '#16211e',
      border: '1px solid #2e403d',
      borderRadius: '12px',
      height: '100%'
    }}>
      <CardContent>
        <Typography sx={{ color: '#e8fdf0', fontSize: '1.1rem', fontWeight: 600, mb: 2 }}>
          {title}
        </Typography>
        <ResponsiveContainer width="100%" height={height}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2e403d" />
            <XAxis dataKey={xAxisKey} stroke="#94a69c" />
            <YAxis stroke="#94a69c" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0d1a12',
                border: '1px solid #2e403d',
                borderRadius: '8px'
              }}
            />
            <Bar
              dataKey={dataKey}
              fill={ACCENT_PURPLE}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

// Pie Chart Component
export const PieChartComponent = ({ title, data, dataKey, nameKey, height = 300 }) => {
  const COLORS = [ACCENT_PURPLE, ACCENT_TEAL, '#8b5cf6', '#f59e0b', '#ef4444'];
  
  return (
    <Card sx={{ 
      backgroundColor: '#16211e', 
      border: '1px solid #2e403d',
      borderRadius: '12px',
      height: '100%'
    }}>
      <CardContent>
        <Typography sx={{ color: '#e8fdf0', fontSize: '1.1rem', fontWeight: 600, mb: 2 }}>
          {title}
        </Typography>
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={true}
              outerRadius={80}
              fill="#8884d8"
              dataKey={dataKey}
              nameKey={nameKey}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0d1a12', 
                border: '1px solid #2e403d',
                borderRadius: '8px'
              }} 
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

// Area Chart Component
export const AreaChartComponent = ({ title, data, dataKey, xAxisKey, height = 300 }) => {
  return (
    <Card sx={{
      backgroundColor: '#16211e',
      border: '1px solid #2e403d',
      borderRadius: '12px',
      height: '100%'
    }}>
      <CardContent>
        <Typography sx={{ color: '#e8fdf0', fontSize: '1.1rem', fontWeight: 600, mb: 2 }}>
          {title}
        </Typography>
        <ResponsiveContainer width="100%" height={height}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2e403d" />
            <XAxis dataKey={xAxisKey} stroke="#94a69c" />
            <YAxis stroke="#94a69c" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0d1a12',
                border: '1px solid #2e403d',
                borderRadius: '8px'
              }}
            />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={ACCENT_PURPLE}
              fill={`${ACCENT_PURPLE}33`}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

// Multi Line Chart Component
export const MultiLineChartComponent = ({ title, data, lines, xAxisKey, height = 300 }) => {
  const COLORS = ['#4ade80', '#ff6b6b', '#4ecdc4', '#8b5cf6', '#f59e0b'];
  
  return (
    <Card sx={{ 
      backgroundColor: '#16211e', 
      border: '1px solid #2e403d',
      borderRadius: '12px',
      height: '100%'
    }}>
      <CardContent>
        <Typography sx={{ color: '#e8fdf0', fontSize: '1.1rem', fontWeight: 600, mb: 2 }}>
          {title}
        </Typography>
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2e403d" />
            <XAxis dataKey={xAxisKey} stroke="#94a69c" />
            <YAxis stroke="#94a69c" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0d1a12', 
                border: '1px solid #2e403d',
                borderRadius: '8px'
              }} 
            />
            <Legend />
            {lines.map((line, index) => (
              <Line
                key={index}
                type="monotone"
                dataKey={line.key}
                stroke={line.color || COLORS[index % COLORS.length]}
                strokeWidth={2}
                dot={{ stroke: line.color || COLORS[index % COLORS.length], strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: line.color || COLORS[index % COLORS.length] }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

// Data Table Component
export const DataTable = ({ title, columns, rows, height = 300 }) => {
  return (
    <Card sx={{ 
      backgroundColor: '#16211e', 
      border: '1px solid #2e403d',
      borderRadius: '12px',
      height: '100%'
    }}>
      <CardContent>
        <Typography sx={{ color: '#e8fdf0', fontSize: '1.1rem', fontWeight: 600, mb: 2 }}>
          {title}
        </Typography>
        <TableContainer component={Paper} sx={{ 
          backgroundColor: 'transparent', 
          maxHeight: height,
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: '#0d1a12',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#4ade80',
            borderRadius: '4px',
          }
        }}>
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                {columns.map((column, index) => (
                  <TableCell 
                    key={index}
                    sx={{ 
                      backgroundColor: '#0d1a12', 
                      color: '#4ade80', 
                      fontWeight: 600,
                      borderBottom: '1px solid #2e403d'
                    }}
                  >
                    {column}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, rowIndex) => (
                <TableRow 
                  key={rowIndex}
                  sx={{ 
                    '&:nth-of-type(odd)': { backgroundColor: 'rgba(22, 33, 30, 0.5)' },
                    '&:hover': { backgroundColor: 'rgba(74, 222, 128, 0.1)' }
                  }}
                >
                  {columns.map((column, colIndex) => (
                    <TableCell 
                      key={colIndex}
                      sx={{ 
                        color: '#e8fdf0', 
                        borderBottom: '1px solid #2e403d',
                        fontSize: '0.875rem'
                      }}
                    >
                      {row[column]}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

// Scatter Chart Component
export const ScatterChartComponent = ({ title, data, height = 300 }) => {
  return (
    <Card sx={{
      backgroundColor: '#16211e',
      border: '1px solid #2e403d',
      borderRadius: '12px',
      height: '100%'
    }}>
      <CardContent>
        <Typography sx={{ color: '#e8fdf0', fontSize: '1.1rem', fontWeight: 600, mb: 2 }}>
          {title}
        </Typography>
        <ResponsiveContainer width="100%" height={height}>
          <ScatterChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2e403d" />
            <XAxis
              type="number"
              dataKey="gdp"
              name="GDP Growth"
              stroke="#94a69c"
              label={{ value: 'GDP Growth (%)', position: 'insideBottom', offset: -5, style: { textAnchor: 'middle', fill: '#94a69c' } }}
            />
            <YAxis
              type="number"
              dataKey="inflation"
              name="Inflation"
              stroke="#94a69c"
              label={{ value: 'Inflation (%)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#94a69c' } }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0d1a12',
                border: '1px solid #2e403d',
                borderRadius: '8px'
              }}
              labelFormatter={(value, name) => [`${name}: ${value}%`]}
            />
            <Scatter
              name="Countries"
              dataKey="inflation"
              fill={ACCENT_PURPLE}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

// Info Card Component
export const InfoCard = ({ title, value, description, icon: Icon }) => {
  return (
    <Card sx={{
      backgroundColor: '#16211e',
      border: '1px solid #2e403d',
      borderRadius: '12px',
      height: '100%',
      '&:hover': {
        boxShadow: '0 0 15px rgba(74, 222, 128, 0.2)',
        border: '1px solid #4ade80'
      }
    }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography sx={{ color: '#94a69c', fontSize: '0.9rem', fontWeight: 600 }}>
            {title}
          </Typography>
          {Icon && <Icon sx={{ color: '#4ade80' }} />}
        </Box>
        <Typography sx={{ color: '#e8fdf0', fontSize: '2rem', fontWeight: 700, mb: 1 }}>
          {value}
        </Typography>
        <Typography sx={{ color: '#94a69c', fontSize: '0.85rem' }}>
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
};

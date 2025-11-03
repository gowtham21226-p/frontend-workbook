import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  Button,
  Paper
} from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import DownloadIcon from '@mui/icons-material/Download';
import GradeIcon from '@mui/icons-material/Grade';
import ReviewsIcon from '@mui/icons-material/Reviews';
import PersonIcon from '@mui/icons-material/Person';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const stats = [
  {
    label: "Total Resources",
    value: 6,
    icon: <MenuBookIcon fontSize="large" color="primary" />,
  },
  {
    label: "Total Downloads",
    value: 7783,
    icon: <DownloadIcon fontSize="large" color="primary" />,
  },
  {
    label: "Average Rating",
    value: 4.5,
    icon: <GradeIcon fontSize="large" color="primary" />,
  },
  {
    label: "User Reviews",
    value: 143,
    icon: <ReviewsIcon fontSize="large" color="primary" />,
  }
];

const weeklyData = [
  { day: "Sep 15", activity: 0 },
  { day: "Sep 16", activity: 0 },
  { day: "Sep 17", activity: 0 },
  { day: "Sep 18", activity: 0 },
  { day: "Sep 19", activity: 0 },
  { day: "Sep 20", activity: 6 },
  { day: "Sep 21", activity: 0 },
];

const recentResources = [
  { title: "Biology Study Guide: Cell Structure", subject: "Science", views: 2156 },
  { title: "World History: The Renaissance", subject: "History", views: 1643 },
  { title: "Introduction to Calculus", subject: "Mathematics", views: 1247 },
  { title: "Business Strategy: Case Studies", subject: "Business", views: 1089 },
  { title: "ML Research: Neural Nets", subject: "Computer Science", views: 892 }
];

const DashboardPage = ({ user, setPage }) => (
  <Box sx={{ display: 'flex', bgcolor: '#f5f7fa', minHeight: '100vh'}}>
    {/* Sidebar */}
    <Box
      sx={{
        width: 260,
        bgcolor: '#fff',
        px: 2,
        py: 3,
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        borderRight: '1px solid #eee',
        minHeight: '100vh'
      }}
    >
      <Typography variant="h6" gutterBottom><MenuBookIcon color="primary" /> EduLibrary</Typography>
      <Box sx={{ mt: 4 }}>
        <Typography variant="body2" fontWeight="bold" color="text.secondary" gutterBottom>
          NAVIGATION
        </Typography>
        <List dense>
          <ListItem selected>
            <ListItemAvatar><Avatar sx={{ bgcolor: "#e0e7ff", color: "#4152B3" }}><MenuBookIcon /></Avatar></ListItemAvatar>
            <ListItemText primary="Dashboard" />
          </ListItem>
          <ListItem button onClick={() => setPage('library')}>
  <ListItemAvatar><Avatar sx={{ bgcolor: "#fcebbd", color: "#F76E11" }}><MenuBookIcon /></Avatar></ListItemAvatar>
  <ListItemText primary="Library" />
</ListItem>
          <ListItem button>
            <ListItemAvatar><Avatar sx={{ bgcolor: "#ccffea", color: "#14A44D" }}><DownloadIcon /></Avatar></ListItemAvatar>
            <ListItemText primary="Upload Resource" />
          </ListItem>
        </List>
      </Box>

      {/* Quick Access */}
      <Box sx={{ mt: 5 }}>
        <Typography variant="body2" fontWeight="bold" color="text.secondary" gutterBottom>
          QUICK ACCESS
        </Typography>
        <List dense>
          <ListItem button>
            <ListItemText primary="Recent Downloads" />
            <Typography color="secondary">12</Typography>
          </ListItem>
          <ListItem button>
            <ListItemText primary="Saved Resources" />
            <Typography color="secondary">8</Typography>
          </ListItem>
        </List>
      </Box>
      <Box sx={{ flexGrow: 1 }} />
      {/* Profile */}
      <Divider sx={{ my: 2 }} />
      <Box display="flex" alignItems="center">
        <Avatar sx={{ bgcolor: "#c4e4ff" }}>
          <PersonIcon color="primary" />
        </Avatar>
        <Box sx={{ ml: 2 }}>
          <Typography fontWeight="bold">{user ? user.name : "User"}</Typography>
          <Typography variant="body2" color="text.secondary">
            {user ? user.role : "Student"}
          </Typography>
        </Box>
      </Box>
    </Box>

    {/* Main Dashboard */}
    <Box sx={{ flex: 1, px: { xs: 1, md: 5 }, py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>Dashboard</Typography>
      <Typography color="text.secondary" gutterBottom>
        Welcome back, {user ? user.name : "User"}. Here’s your library overview.
      </Typography>

      <Grid container spacing={2} sx={{ mt: 1, mb: 2 }}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={6} md={3} key={stat.label}>
            <Card sx={{ minWidth: 160, borderRadius: 3, boxShadow: 2, background: "#fff" }}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={2}>
                  {stat.icon}
                  <Box>
                    <Typography fontWeight="bold" fontSize={24}>{stat.value}</Typography>
                    <Typography fontSize={15} color="text.secondary">{stat.label}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Weekly Activity Chart */}
      <Paper elevation={2} sx={{ borderRadius: 4, mb: 3, p: 3 }}>
        <Typography variant="h6" gutterBottom>Weekly Activity</Typography>
        <Box sx={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="activity" fill="#4152B3" radius={12} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </Paper>

      {/* Recent Resources */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={7}>
          <Paper elevation={1} sx={{ borderRadius: 3, p: 2, mb: 1 }}>
            <Typography variant="h6">
              Recent Resources
            </Typography>
            <List>
              {recentResources.map((r, i) => (
                <ListItem key={i} divider>
                  <ListItemAvatar><Avatar sx={{ bgcolor: "#e0e7ff", color: "#4152B3" }}>{i + 1}</Avatar></ListItemAvatar>
                  <ListItemText 
                    primary={r.title} 
                    secondary={r.subject}
                  />
                  <Typography variant="body2" color="text.secondary">{r.views} views</Typography>
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
        <Grid item xs={12} md={5}>
          <Paper elevation={1} sx={{ borderRadius: 3, p: 2 }}>
            <Typography variant="h6">Quick Actions</Typography>
            <Button variant="contained" sx={{ mt: 2, bgcolor: "#4152B3" }} fullWidth>
              Upload New Resource
            </Button>
            <Button
  variant="outlined"
  sx={{ mt: 2, borderColor: "#F76E11", color: "#F76E11" }}
  fullWidth
  onClick={() => setPage('library')}
>
  Go to Library
</Button>
            <Button variant="outlined" sx={{ mt: 2, borderColor: "#4152B3", color: "#4152B3" }} fullWidth>
              Download History
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  </Box>
);

export default DashboardPage;

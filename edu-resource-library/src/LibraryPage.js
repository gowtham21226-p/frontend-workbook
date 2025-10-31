import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  Chip,
  Button,
  InputAdornment,
  Avatar
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import MenuBookIcon from '@mui/icons-material/MenuBook';

const sampleResources = [
  {
    id: 1,
    title: "Biology Study Guide: Cell Structure",
    subject: "Science",
    downloads: 2456,
    file: "/files/bio-study-guide.pdf"
  },
  {
    id: 2,
    title: "World History: The Renaissance",
    subject: "History",
    downloads: 1643,
    file: "/files/history-renaissance.pdf"
  },
  {
    id: 3,
    title: "Introduction to Calculus",
    subject: "Mathematics",
    downloads: 1247,
    file: "/files/intro-calculus.pdf"
  },
  {
    id: 4,
    title: "ML Research: Neural Nets",
    subject: "Computer Science",
    downloads: 892,
    file: "/files/ml-neuralnets.pdf"
  },
  {
    id: 5,
    title: "Business Strategy: Case Studies",
    subject: "Business",
    downloads: 1089,
    file: "/files/business-strategy.pdf"
  },
];

const uniqueSubjects = [
  "Science", "History", "Mathematics", "Computer Science", "Business"
];

const LibraryPage = ({ setPage }) => {
  const [query, setQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');

  const filtered = sampleResources.filter(r =>
    (subjectFilter === 'All' || r.subject === subjectFilter)
    && r.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Box sx={{ px: 2, py: 3 }}>
        <Button
  variant="outlined"
  sx={{ mb: 2 }}
  onClick={() => setPage('dashboard')}
>
  ← Back to Dashboard
</Button>

      <Typography variant="h4" fontWeight="bold" gutterBottom>Library</Typography>
      <Typography color="text.secondary" gutterBottom>
        Browse and download all educational materials from the library.
      </Typography>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search resources..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="primary" />
                </InputAdornment>
              )
            }}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Chip
            label="All"
            color={subjectFilter === "All" ? "primary" : "default"}
            onClick={() => setSubjectFilter("All")}
            sx={{ mr: 1, cursor: 'pointer' }}
          />
          {uniqueSubjects.map(s => (
            <Chip
              key={s}
              label={s}
              color={subjectFilter === s ? "primary" : "default"}
              onClick={() => setSubjectFilter(s)}
              sx={{ mr: 1, cursor: 'pointer' }}
            />
          ))}
        </Grid>
      </Grid>
      <Grid container spacing={3}>
        {filtered.length === 0 && (
          <Grid item xs={12}>
            <Typography color="text.secondary" align="center" sx={{ mt: 5 }}>
              No resources found.
            </Typography>
          </Grid>
        )}
        {filtered.map((res) => (
          <Grid item xs={12} md={6} lg={4} key={res.id}>
            <Card elevation={3} sx={{ borderRadius: 3, background:"#fff" }}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={2}>
                  <Avatar sx={{ bgcolor: "#4152B3" }}>
                    <MenuBookIcon fontSize="small" />
                  </Avatar>
                  <Typography fontWeight="bold" fontSize={18}>
                    {res.title}
                  </Typography>
                </Box>
                <Typography sx={{ mt: 1 }} color="text.secondary">{res.subject}</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, mb: 1 }}>
                  <FileDownloadIcon fontSize="small" color="primary" /> 
                  <Typography sx={{ ml: 0.5 }} color="text.secondary" fontSize={15}>
                    {res.downloads} downloads
                  </Typography>
                </Box>
                <Button
                  href={res.file}
                  target="_blank"
                  download
                  fullWidth
                  sx={{ mt: 1, bgcolor: "#4152B3" }}
                  variant="contained"
                  startIcon={<FileDownloadIcon />}
                >
                  Download
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default LibraryPage;

import React, { useState } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Avatar,
  IconButton,
  Container,
} from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';

import SignInPage from './SignInPage';
import RegisterPage from './RegisterPage';
import DashboardPage from './DashboardPage';
import ResourceListPage from './ResourceListPage';
import ResourceDetailPage from './ResourceDetailPage';
import ResourceUploadPage from './ResourceUploadPage';
import UserManagementPage from './UserManagementPage';
import FeedbackPage from './FeedbackPage';
import NotFoundPage from './NotFoundPage';
import LibraryPage from './LibraryPage';

const theme = createTheme({
  palette: {
    primary: { main: '#4152B3' },
    secondary: { main: '#F76E11' },
    background: { default: '#f4f7fc' },
  },
  typography: {
    fontFamily: '"Rubik", "Segoe UI", Arial, sans-serif'
  },
});

const defaultResources = [
  { id: 1, title: 'Database Textbook', type: 'Textbook', description: 'Relational DB book', file: 'db.pdf', feedback: [] },
  { id: 2, title: 'Disease Detection Paper', type: 'Research Paper', description: 'Deep learning in healthcare', file: 'disease.pdf', feedback: [] },
];

const defaultUsers = [
  { id: 1, name: 'admin', role: 'Admin', password: '123' },
  { id: 2, name: 'student', role: 'Student', password: '123' },
  { id: 3, name: 'educator', role: 'Educator', password: '123' },
];

function App() {
  const [page, setPage] = useState('signin');
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(defaultUsers);
  const [resources, setResources] = useState(defaultResources);
  const [selectedResource, setSelectedResource] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  // Auth logic
  const handleSignIn = ({ name, password }) => {
    const matched = users.find(u => u.name === name && u.password === password);
    if (matched) {
      setUser(matched);
      setPage('dashboard');
      return true;
    }
    return false;
  };

  const handleRegister = ({ name, password, role }) => {
    if (users.find(u => u.name === name)) return false;
    const newUser = {
      id: users.length + 1,
      name,
      password,
      role
    };
    setUsers([...users, newUser]);
    setUser(newUser);
    setPage('dashboard');
    return true;
  };

  // Resource feedback
  const handleFeedbackSubmit = (resourceId, text) => {
    setResources(resources.map(r =>
      r.id === resourceId ? { ...r, feedback: [...r.feedback, { user: user.name, text }] } : r
    ));
    setShowFeedback(false);
  };

  // Resource upload (admin)
  const handleResourceUpload = ({ title, type, file }) => {
    setResources([
      ...resources,
      {
        id: resources.length + 1,
        title,
        type,
        description: `Uploaded by ${user.name}`,
        file: file.name,
        feedback: [],
      }
    ]);
    setPage('resources');
  };

  const handleLogout = () => {
    setUser(null);
    setPage('signin');
  };

  // Main render logic
  let pageComponent = null;
  if (page === 'signin') {
    pageComponent = (
      <SignInPage
        onRegister={() => setPage('register')}
        onSignIn={handleSignIn}
        onSuccess={() => setPage('dashboard')}
      />
    );
  } else if (page === 'register') {
    pageComponent = (
      <RegisterPage
        onSignIn={() => setPage('signin')}
        onRegister={handleRegister}
        onSuccess={() => setPage('dashboard')}
      />
    );
  } else {
    pageComponent = (
      <>
        <AppBar position="static" color="primary" elevation={2}>
          <Toolbar>
            <IconButton edge="start" color="inherit" sx={{ mr: 2 }}>
              <MenuBookIcon />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Edu Resource Library
            </Typography>
            {user && (
              <Avatar sx={{ bgcolor: "#F76E11", mr: 1 }}>
                {user.name[0].toUpperCase()}
              </Avatar>
            )}
            {user && (
              <Button color="secondary" variant="contained" onClick={handleLogout}>
                Logout
              </Button>
            )}
          </Toolbar>
        </AppBar>

        {/* MAIN CONTENT - Add library route here */}
        <Container maxWidth="md" sx={{ mt: 3, mb: 3 }}>
          {page === 'dashboard' && <DashboardPage user={user} setPage={setPage} />}
          {page === 'library' && <LibraryPage />}
          {page === 'resources' && (
            <ResourceListPage
              resources={resources}
              onSelectResource={r => { setSelectedResource(r); setPage('resource-detail'); }}
            />
          )}
          {page === 'resource-detail' && selectedResource && (
            showFeedback ?
              <FeedbackPage
                resourceTitle={selectedResource.title}
                onBack={() => setShowFeedback(false)}
                onSubmit={txt => handleFeedbackSubmit(selectedResource.id, txt)}
              />
              :
              <ResourceDetailPage
                resource={resources.find(r => r.id === selectedResource.id)}
                onBack={() => setPage('resources')}
                onFeedback={() => setShowFeedback(true)}
              />
          )}
          {page === 'upload' && user.role === 'Admin' && (
            <ResourceUploadPage onUpload={handleResourceUpload} />
          )}
          {page === 'users' && user.role === 'Admin' && (
            <UserManagementPage users={users} />
          )}
          {/* Update this NotFound block to include library */}
          {(page !== 'dashboard'
            && page !== 'library'
            && page !== 'resources'
            && page !== 'resource-detail'
            && page !== 'upload'
            && page !== 'users') && (
              <NotFoundPage />
          )}
        </Container>

        {/* Optional: Add a nice footer */}
        <Box sx={{ bgcolor: "#4152B3", color: "#fff", py: 2, textAlign: "center" }}>
          <Typography variant="body2">
            © 2025 Edu Resource Library | Made with React & Material UI
          </Typography>
        </Box>
      </>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {pageComponent}
    </ThemeProvider>
  );
}

export default App;

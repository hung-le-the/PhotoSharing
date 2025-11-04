import React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';
import { useLocation } from 'react-router-dom';
import models from '../../modelData/models';

export default function TopBar() {
  const location = useLocation();
  const path = location.pathname;

  let rightText = 'All Users';
  const usersMatch = path.match(/^\/users\/([^/]+)$/);
  const photosMatch = path.match(/^\/photos\/([^/]+)$/);

  if (usersMatch) {
    const id = usersMatch[1];
    const u = models.userModel(id);
    rightText = u ? `${u.first_name} ${u.last_name}` : 'User';
  } else if (photosMatch) {
    const id = photosMatch[1];
    const u = models.userModel(id);
    rightText = u ? `Photos of ${u.first_name} ${u.last_name}` : 'Photos';
  } else if (path === '/users' || path === '/') {
    rightText = 'All Users';
  }

  return (
    <AppBar position="static">
      <Toolbar style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6">Photo Sharing</Typography>
        <Typography variant="subtitle1">{rightText}</Typography>
      </Toolbar>
    </AppBar>
  );
}

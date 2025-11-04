import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Card, CardContent, Button } from '@mui/material';
import models from '../../modelData/models';

export default function UserDetail() {
  const { userId } = useParams();
  const user = models.userModel(userId);

  if (!user) {
    return <Typography variant="h6">User not found</Typography>;
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h5">{user.first_name} {user.last_name}</Typography>
        <Typography variant="body2">📍 {user.location}</Typography>
        <Typography variant="body1" style={{ marginTop: 8 }}>{user.description}</Typography>
        <Typography variant="subtitle2" style={{ marginTop: 8 }}>💼 {user.occupation}</Typography>

        <Button
          component={Link}
          to={`/photos/${user._id}`}
          variant="contained"
          color="primary"
          style={{ marginTop: 12 }}
        >
          View Photos
        </Button>
      </CardContent>
    </Card>
  );
}

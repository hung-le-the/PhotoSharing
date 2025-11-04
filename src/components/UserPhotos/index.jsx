import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Typography, Card, CardContent, CardMedia, List, ListItem, ListItemText, Grid } from '@mui/material';
import models from '../../modelData/models';

function formatDate(dt) {
  try {
    const d = new Date(dt);
    return d.toLocaleString();
  } catch (e) {
    return dt;
  }
}

export default function UserPhotos() {
  const { userId } = useParams();
  const photos = models.photoOfUserModel(userId);
  const user = models.userModel(userId);

  if (!user) return <Typography variant="h6">User not found</Typography>;
  if (!photos || photos.length === 0) return <Typography variant="body1">No photos.</Typography>;

  return (
    <div>
      <Typography variant="h5" style={{ marginBottom: 12 }}>
        Photos of {user.first_name} {user.last_name}
      </Typography>

      <Grid container spacing={3}>
        {photos.map(photo => (
          <Grid item xs={12} md={6} key={photo._id}>
            <Card>
              <CardMedia
                component="img"
                alt={photo.file_name}
                image={process.env.PUBLIC_URL + `/images/${photo.file_name}`}
                title={photo.file_name}
                style={{ maxHeight: 400, objectFit: 'cover' }}
              />
              <CardContent>
                <Typography variant="caption">Uploaded: {formatDate(photo.date_time)}</Typography>

                <Typography variant="subtitle1" style={{ marginTop: 8 }}>Comments</Typography>
                <List>
                  {photo.comments && photo.comments.length > 0 ? (
                    photo.comments.map(c => (
                      <ListItem key={c._id} alignItems="flex-start">
                        <ListItemText
                          primary={
                            <span>
                              <Link to={`/users/${c.user._id}`}>
                                {c.user.first_name} {c.user.last_name}
                              </Link>
                              <span style={{ marginLeft: 8, fontSize: '0.9em', color: '#666' }}>
                                {formatDate(c.date_time)}
                              </span>
                            </span>
                          }
                          secondary={c.comment}
                        />
                      </ListItem>
                    ))
                  ) : (
                    <ListItem><ListItemText secondary="No comments" /></ListItem>
                  )}
                </List>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

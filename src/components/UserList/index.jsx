import React from 'react';
import { Link } from 'react-router-dom';
import { List, ListItem, ListItemText, Typography, Divider } from '@mui/material';
import models from '../../modelData/models';

export default function UserList() {
  const users = models.userListModel();

  return (
    <nav aria-label="user list">
      <List>
        {users.map(user => (
          <React.Fragment key={user._id}>
            <ListItem button component={Link} to={`/users/${user._id}`}>
              <ListItemText primary={`${user.first_name} ${user.last_name}`} />
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </nav>
  );
}

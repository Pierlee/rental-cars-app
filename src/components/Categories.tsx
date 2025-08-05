import React from 'react';
import { List, ListItemButton, ListItemText, Typography, Divider } from '@mui/material';
import { Link } from 'react-router-dom';

const categories = ['All', 'Sedan', 'SUV', 'Sports Car', 'Truck', 'Van'];

const Categories: React.FC = () => {
  return (
    <div>
      <Typography variant="h6" sx={{ p: 2 }}>
        Categories
      </Typography>
      <Divider />
      <List component="nav">
        {categories.map((category) => {
          const slug =
            category === 'All'
              ? '/'
              : `/category/${category.toLowerCase().replace(/\s+/g, '-')}`;
          return (
            <ListItemButton component={Link} to={slug} key={category}>
              <ListItemText primary={category} />
            </ListItemButton>
          );
        })}
      </List>
    </div>
  );
};

export default Categories;

import React from 'react';
import { Grid, Card, CardContent, Typography, CardMedia } from '@mui/material';
import { useParams } from 'react-router-dom';

const allCars = [
  {
    name: 'Toyota Camry',
    category: 'Sedan',
    price: 50,
    image: 'https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&h=350',
  },
  {
    name: 'Honda CR-V',
    category: 'SUV',
    price: 70,
    image: 'https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg?auto=compress&cs=tinysrgb&h=350',
  },
  {
    name: 'Ford Mustang',
    category: 'Sports Car',
    price: 90,
    image: 'https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&h=350',
  },
  {
    name: 'Chevy Silverado',
    category: 'Truck',
    price: 75,
    image: 'https://images.pexels.com/photos/93632/pexels-photo-93632.jpeg?auto=compress&cs=tinysrgb&h=350',
  },
  {
    name: 'Chrysler Pacifica',
    category: 'Van',
    price: 60,
    image: 'https://images.pexels.com/photos/270268/pexels-photo-270268.jpeg?auto=compress&cs=tinysrgb&h=350',
  },
];

const CarGrid: React.FC = () => {
  const { type } = useParams<{ type?: string }>();

  const normalizedType = type?.replace(/-/g, ' ').toLowerCase();

  const filteredCars =
    !type || normalizedType === 'all'
      ? allCars
      : allCars.filter(
          (car) => car.category.toLowerCase() === normalizedType
        );

  return (
    <Grid container spacing={2}>
      {filteredCars.map((car, index) => (
        <Grid key={index} width={{ xs: '100%', sm: '50%', md: '33.33%' }}>
          <Card>
            <CardMedia
              component="img"
              image={car.image}
              alt={car.name}
              sx={{ height: 140, objectFit: 'cover' }}
            />
            <CardContent>
              <Typography gutterBottom variant="h5">
                {car.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {car.category} - ${car.price}/day
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default CarGrid;

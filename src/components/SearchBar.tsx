import React from 'react';
import { Paper, TextField, Button, Slider, Typography, Grid } from '@mui/material';

const SearchBar: React.FC = () => {
  return (
    <Paper style={{ padding: '16px', margin: '16px 0' }}>
      <Grid container columnSpacing={2} rowSpacing={2} alignItems="center">
        <Grid width={{ xs: '100%', sm: '50%', md: '25%' }}>
          <TextField label="Destination" fullWidth />
        </Grid>

        <Grid width={{ xs: '100%', sm: '50%', md: '25%' }}>
          <TextField type="date" fullWidth />
        </Grid>

        <Grid width={{ xs: '100%', sm: '50%', md: '16.66%' }}>
          <TextField label="Trip Type" fullWidth />
        </Grid>

        <Grid width={{ xs: '100%', sm: '50%', md: '16.66%' }}>
          <Typography gutterBottom>Price Range</Typography>
          <Slider
            defaultValue={50}
            aria-labelledby="discrete-slider"
            valueLabelDisplay="auto"
            step={10}
            marks
            min={10}
            max={100}
          />
        </Grid>

        <Grid width={{ xs: '100%', sm: '100%', md: '16.66%' }}>
          <Button variant="contained" color="primary" fullWidth sx={{ height: '56px' }}>
            Search
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default SearchBar;

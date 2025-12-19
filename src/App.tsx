import React from 'react';
import { Container, Box } from '@mui/material';
import WithdrawalPage from './components/WithdrawalPage';

const App: React.FC = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: 'background.default',
        padding: { xs: '16px', sm: '24px' },
      }}
    >
      <Container
        maxWidth="sm"
        sx={{
          padding: 0,
          maxWidth: '600px',
          minWidth: '320px',
        }}
      >
        <WithdrawalPage />
      </Container>
    </Box>
  );
};

export default App;


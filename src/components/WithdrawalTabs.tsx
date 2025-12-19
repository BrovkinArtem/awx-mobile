import React from 'react';
import { Button, Box } from '@mui/material';

interface WithdrawalTabsProps {
  activeTab: number;
  onTabChange: (value: number) => void;
}

const WithdrawalTabs: React.FC<WithdrawalTabsProps> = ({ activeTab, onTabChange }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: '8px',
        marginBottom: '8px',
      }}
    >
      <Button
        onClick={() => onTabChange(0)}
        variant={activeTab === 0 ? 'contained' : 'outlined'}
        sx={{
          flex: 1,
          backgroundColor: activeTab === 0 ? '#000000' : '#ffffff',
          color: activeTab === 0 ? '#ffffff' : '#000000',
          borderColor: '#e0e0e0',
          borderRadius: '8px',
          minHeight: '44px',
          fontWeight: 500,
          fontSize: '16px',
          '&:hover': {
            backgroundColor: activeTab === 0 ? '#000000' : '#f5f5f5',
            borderColor: '#e0e0e0',
          },
        }}
      >
        Банки
      </Button>
      <Button
        onClick={() => onTabChange(1)}
        variant={activeTab === 1 ? 'contained' : 'outlined'}
        sx={{
          flex: 1,
          backgroundColor: activeTab === 1 ? '#000000' : '#ffffff',
          color: activeTab === 1 ? '#ffffff' : '#000000',
          borderColor: '#e0e0e0',
          borderRadius: '8px',
          minHeight: '44px',
          fontWeight: 500,
          fontSize: '16px',
          '&:hover': {
            backgroundColor: activeTab === 1 ? '#000000' : '#f5f5f5',
            borderColor: '#e0e0e0',
          },
        }}
      >
        Наличные
      </Button>
      <Button
        onClick={() => onTabChange(2)}
        variant={activeTab === 2 ? 'contained' : 'outlined'}
        sx={{
          flex: 1,
          backgroundColor: activeTab === 2 ? '#000000' : '#ffffff',
          color: activeTab === 2 ? '#ffffff' : '#000000',
          borderColor: '#e0e0e0',
          borderRadius: '8px',
          minHeight: '44px',
          fontWeight: 500,
          fontSize: '16px',
          '&:hover': {
            backgroundColor: activeTab === 2 ? '#000000' : '#f5f5f5',
            borderColor: '#e0e0e0',
          },
        }}
      >
        Курьер
      </Button>
    </Box>
  );
};

export default WithdrawalTabs;


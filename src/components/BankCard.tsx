import React from 'react';
import { Card, CardContent, Box, Typography, IconButton } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const BankCard: React.FC = () => {
  return (
    <Card>
      <CardContent
        sx={{
          display: 'flex',
          alignItems: 'center',
          padding: '16px',
          '&:last-child': {
            paddingBottom: '16px',
          },
        }}
      >
        <Box
          sx={{
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            backgroundColor: '#f0f0f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '12px',
            fontSize: '20px',
            fontWeight: 600,
          }}
        >
          P
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="body1"
            sx={{
              fontWeight: 500,
              marginBottom: '4px',
            }}
          >
            Альфа-банк cash-in
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
            }}
          >
            1 USDT = 61.55 RUR
          </Typography>
        </Box>
        <IconButton
          size="small"
          sx={{
            padding: '4px',
          }}
        >
          <KeyboardArrowDownIcon />
        </IconButton>
      </CardContent>
    </Card>
  );
};

export default BankCard;


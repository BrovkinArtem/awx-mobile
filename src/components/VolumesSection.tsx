import React, { useState } from 'react';
import { Box, Typography, TextField, IconButton, Slider } from '@mui/material';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';

const VolumesSection: React.FC = () => {
  const [giveValue, setGiveValue] = useState('1 300.00000');
  const [receiveValue, setReceiveValue] = useState('1 200.00');
  const [sliderValue, setSliderValue] = useState(30);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <Typography
        variant="body1"
        sx={{
          fontWeight: 600,
        }}
      >
        Объемы
      </Typography>

      <Box
        sx={{
          display: 'flex',
          gap: { xs: '8px', sm: '12px' },
          flexDirection: { xs: 'column', sm: 'row' },
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="body2"
            sx={{
              marginBottom: '8px',
              color: 'text.secondary',
            }}
          >
            Отдаете (лот 1000)
          </Typography>
          <Box
            sx={{
              position: 'relative',
            }}
          >
            <TextField
              fullWidth
              value={giveValue}
              onChange={(e) => setGiveValue(e.target.value)}
              placeholder="0.00000"
              autoFocus
              InputProps={{
                startAdornment: (
                  <IconButton
                    size="small"
                    onClick={() => {}}
                    sx={{
                      marginRight: '4px',
                    }}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                ),
                endAdornment: (
                  <IconButton
                    size="small"
                    onClick={() => {}}
                    sx={{
                      marginLeft: '4px',
                    }}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  paddingLeft: '4px',
                  paddingRight: '4px',
                },
              }}
            />
            <Typography
              variant="body2"
              sx={{
                marginTop: '4px',
                color: 'text.secondary',
              }}
            >
              Ethereum, ETH
            </Typography>
          </Box>
        </Box>

        <Box sx={{ flex: 1 }}>
          <Typography
            variant="body2"
            sx={{
              marginBottom: '8px',
              color: 'text.secondary',
            }}
          >
            Получаете (лот 1000)
          </Typography>
          <Box>
            <TextField
              fullWidth
              value={receiveValue}
              onChange={(e) => setReceiveValue(e.target.value)}
              placeholder="0.00"
              InputProps={{
                startAdornment: (
                  <IconButton
                    size="small"
                    onClick={() => {}}
                    sx={{
                      marginRight: '4px',
                    }}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                ),
                endAdornment: (
                  <IconButton
                    size="small"
                    onClick={() => {}}
                    sx={{
                      marginLeft: '4px',
                    }}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  paddingLeft: '4px',
                  paddingRight: '4px',
                },
              }}
            />
            <Typography
              variant="body2"
              sx={{
                marginTop: '4px',
                color: 'text.secondary',
              }}
            >
              Рубль, RUR
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          marginTop: '8px',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '8px',
          }}
        >
          <Typography variant="body2" sx={{ fontSize: '12px', color: 'text.secondary' }}>
            min
          </Typography>
          <Typography variant="body2" sx={{ fontSize: '12px', color: 'text.secondary' }}>
            50%
          </Typography>
          <Typography variant="body2" sx={{ fontSize: '12px', color: 'text.secondary' }}>
            75%
          </Typography>
          <Typography variant="body2" sx={{ fontSize: '12px', color: 'text.secondary' }}>
            max
          </Typography>
        </Box>
        <Slider
          value={sliderValue}
          onChange={(_, value) => setSliderValue(value as number)}
          min={0}
          max={100}
        />
      </Box>
    </Box>
  );
};

export default VolumesSection;


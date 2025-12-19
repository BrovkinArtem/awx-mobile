import React, { useState } from 'react';
import { Box, Typography, TextField, Checkbox, FormControlLabel, Radio, RadioGroup, FormControl, Card, CardContent } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';

const RequisitesSection: React.FC = () => {
  const [saveDetails, setSaveDetails] = useState(true);
  const [detailType, setDetailType] = useState('card');

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography
          variant="body1"
          sx={{
            fontWeight: 600,
          }}
        >
          Реквизиты
        </Typography>
        <FormControlLabel
          control={
            <Checkbox
              checked={saveDetails}
              onChange={(e) => setSaveDetails(e.target.checked)}
            />
          }
          label={
            <Typography variant="body2">
              Сохранить реквизиты
            </Typography>
          }
        />
      </Box>

      <Card>
        <CardContent
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            padding: '16px',
            '&:last-child': {
              paddingBottom: '16px',
            },
          }}
        >
          <FormControl>
            <RadioGroup
              row
              value={detailType}
              onChange={(e) => setDetailType(e.target.value)}
              sx={{
                gap: '24px',
              }}
            >
              <FormControlLabel
                value="card"
                control={<Radio />}
                label={
                  <Typography variant="body2">
                    Номер карты
                  </Typography>
                }
              />
              <FormControlLabel
                value="contract"
                control={<Radio />}
                label={
                  <Typography variant="body2">
                    Номер договора
                  </Typography>
                }
              />
            </RadioGroup>
          </FormControl>

          <TextField
            fullWidth
            label="Номер карты"
            placeholder=""
            InputProps={{
              endAdornment: (
                <EditIcon
                  sx={{
                    color: 'text.secondary',
                    fontSize: '20px',
                    cursor: 'pointer',
                  }}
                />
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                paddingRight: '12px',
              },
            }}
          />
        </CardContent>
      </Card>

      <TextField
        fullWidth
        label="ФИО владельца"
        placeholder=""
        InputProps={{
          endAdornment: (
            <EditIcon
              sx={{
                color: 'text.secondary',
                fontSize: '20px',
                cursor: 'pointer',
              }}
            />
          ),
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            paddingRight: '12px',
            backgroundColor: '#ffffff',
          },
        }}
      />

      <TextField
        fullWidth
        label="Адрес"
        placeholder=""
        InputProps={{
          endAdornment: (
            <EditIcon
              sx={{
                color: 'text.secondary',
                fontSize: '20px',
                cursor: 'pointer',
              }}
            />
          ),
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            paddingRight: '12px',
            backgroundColor: '#ffffff',
          },
        }}
      />
    </Box>
  );
};

export default RequisitesSection;


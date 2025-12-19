import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import WithdrawalTabs from './WithdrawalTabs';
import BankCard from './BankCard';
import VolumesSection from './VolumesSection';
import RequisitesSection from './RequisitesSection';

const WithdrawalPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        padding: { xs: '16px', sm: '20px' },
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          marginBottom: '8px',
        }}
      >
        Способ вывода
      </Typography>

      <WithdrawalTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 0 && (
        <>
          <BankCard />
          <VolumesSection />
          <RequisitesSection />
        </>
      )}
    </Box>
  );
};

export default WithdrawalPage;


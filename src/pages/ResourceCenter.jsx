import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import PageHero from '../components/PageHero';
import { resourceCenterApi } from '../services/api';

const sectionContent = {
  'financial-accounts': {
    title: 'Financial Statements',
    subtitle: "A breakdown of the party's income, expenditures, and financial activities.",
    image: '/images/meet.png',
  },
  harambees: {
    title: 'Harambees',
    subtitle: 'Information about party harambees and community fundraising.',
    image: '/images/harambee.jpeg',
  },
  'self-donations': {
    title: 'Self Donations',
    subtitle: 'Information about self donations to the party.',
    image: '/images/donations.jpeg',
  },
};

const ResourceCenter = ({ section }) => {
  const content = sectionContent[section];
  const isFinancialAccounts = section === 'financial-accounts';
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(isFinancialAccounts);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isFinancialAccounts) return undefined;

    let isActive = true;
    resourceCenterApi.getFinancialDocuments()
      .then((items) => {
        if (isActive) setDocuments(items);
      })
      .catch(() => {
        if (isActive) setError('Financial statements are temporarily unavailable. Please try again later.');
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [isFinancialAccounts]);

  return (
    <Box>
      <PageHero
        tag="Resource Center"
        title={content.title}
        subtitle={content.subtitle}
        image={content.image}
      />
      <Container maxWidth="lg" sx={{ pb: { xs: 5, md: 8 } }}>
        {isFinancialAccounts ? (
          <Stack spacing={2}>
            {error && <Alert severity="error">{error}</Alert>}
            {isLoading && <Typography role="status">Loading financial statements…</Typography>}
            {!isLoading && !error && documents.length === 0 && (
              <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 }, textAlign: 'center' }}>
                <Typography color="text.secondary">
                  No financial statements are available yet.
                </Typography>
              </Paper>
            )}
            {documents.map((document) => {
              const documentUrl = document.document_url || document.document;
              return (
                <Paper
                  key={document.id}
                  variant="outlined"
                  sx={{
                    px: { xs: 2, sm: 3 },
                    py: 2.5,
                    display: 'flex',
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    justifyContent: 'space-between',
                    gap: 2,
                    flexDirection: { xs: 'column', sm: 'row' },
                  }}
                >
                  <Box>
                    <Typography component="h2" variant="h6" sx={{ fontWeight: 700 }}>
                      {document.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {document.document_name}
                    </Typography>
                  </Box>
                  {documentUrl && (
                    <Button
                      component="a"
                      href={documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      startIcon={<FileDownloadOutlinedIcon />}
                      sx={{ flexShrink: 0 }}
                    >
                      Download
                    </Button>
                  )}
                </Paper>
              );
            })}
          </Stack>
        ) : (
          <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
            <Typography color="text.secondary">
              No information is currently available. Please check back soon.
            </Typography>
          </Paper>
        )}
      </Container>
    </Box>
  );
};

export default ResourceCenter;

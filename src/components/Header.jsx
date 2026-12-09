import React, { useState, useEffect } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Container, 
  Box,
  Button,
  MenuItem,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link, useNavigate } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const TopHeader = styled(AppBar)(({ theme, scrolled }) => ({
  backgroundColor: '#168b1b',
  padding: '0',
  transform: scrolled ? 'translateY(-100%)' : 'translateY(0)',
  transition: 'transform 220ms ease-in-out',
  borderBottom: '2px solid #f3c93f',
  borderRadius: 0,
  zIndex: theme.zIndex.drawer + 2,
}));

const BottomHeader = styled(AppBar)(({ theme, scrolled }) => ({
  backgroundColor: '#ffffff',
  top: scrolled ? 0 : '64px',
  height: '80px',
  transition: 'top 220ms ease-in-out, box-shadow 220ms ease-in-out',
  boxShadow: scrolled ? '0 6px 20px rgba(16, 59, 41, 0.12)' : 'none',
  borderBottom: '1px solid #dce3dc',
  borderRadius: 0,
  zIndex: theme.zIndex.drawer + 1,
  [theme.breakpoints.up('md')]: {
    top: scrolled ? 0 : '82px',
  },
}));

const NavButton = styled(Button)(({ theme }) => ({
  color: theme.palette.primary.dark,
  fontWeight: 700,
  fontSize: '0.82rem',
  padding: '6px 10px',
  minWidth: 0,
  '&:hover': {
    backgroundColor: '#f5f6f2',
    color: theme.palette.primary.dark,
  },
  transition: 'all 180ms ease',
  borderRadius: 4,
}));

const Logo = styled('img')({
  height: '76px',
  width: 'auto',
  marginRight: '20px',
  cursor: 'pointer',
  borderRadius: '50%',
  transition: 'transform 180ms ease',
  '@media (max-width: 899.95px)': {
    height: '56px',
    marginRight: '12px',
  },
  '&:hover': {
    transform: 'scale(1.03)',
  }
});

const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
  '&:hover': {
    backgroundColor: '#f5f6f2',
    color: theme.palette.primary.dark,
  },
  width: '100%',
  minWidth: '220px',
  minHeight: '48px',
  padding: '15px 24px',
  color: '#1d2922',
  transition: 'background-color 180ms ease, color 180ms ease',
}));

const JoinButton = styled(Button)(({ theme }) => ({
  fontWeight: 700,
  fontSize: '0.78rem',
  padding: '4px 14px',
  minWidth: 0,
  backgroundColor: theme.palette.primary.main,
  color: '#fff',
  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
    color: '#fff',
  },
  transition: 'all 180ms ease',
  borderRadius: '4px',
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  textDecoration: 'none',
}));

const Header = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [resourceCenterOpen, setResourceCenterOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleClose = () => {
    setActiveMenu(null);
  };

  const handleMenuItemClick = (path) => {
    navigate(path);
    handleClose();
    setMobileOpen(false);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const aboutMenuItems = [
    { label: 'Who We Are', path: '/about/who-we-are' },
    { label: 'National Leadership', path: '/about/leadership' },
    { label: 'Campaigns', path: '/about/what-we-do' },
    { label: 'Our Constitution', path: '/about/rules' },
    { label: 'Election Integrity', path: '/election-integrity' },
  ];

  const resourceCenterMenuItems = [
    { label: 'Financial Accounts', path: '/resource-center/financial-accounts' },
    { label: 'Donations', path: '/resource-center/donations' },
    { label: 'Harambees', path: '/resource-center/harambees' },
    { label: 'Self Donations', path: '/resource-center/self-donations' },
  ];

  const navItems = [
    { label: 'HOME', path: '/' },
    { label: 'ABOUT', path: null, isMenu: true, menuName: 'about' },
    { label: 'RESOURCE CENTER', path: null, isMenu: true, menuName: 'resource-center' },
    { label: 'NEWS', path: '/news' },
    { label: 'EVENTS', path: '/events' },
    { label: 'GALLERY', path: '/about/gallery' },
    { label: 'SHOP', path: '/shop' },
    { label: 'CONTACT', path: '/contact' },
  ];

  const renderDrawerMenu = (item, items, isExpanded, onToggle) => (
    <React.Fragment key={item.label}>
      <ListItem
        onClick={onToggle}
        aria-expanded={isExpanded}
        sx={{
          cursor: 'pointer',
          minHeight: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          '&:hover': { backgroundColor: '#f5f6f2' },
        }}
      >
        <ListItemText primary={item.label} />
        <ArrowDropDownIcon sx={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.2s' }} />
      </ListItem>
      {isExpanded && (
        <List component="div" disablePadding>
          {items.map((menuItem) => (
            <ListItem
              key={menuItem.path}
              onClick={() => handleMenuItemClick(menuItem.path)}
              sx={{
                pl: 4,
                cursor: 'pointer',
                minHeight: 48,
                '&:hover': { backgroundColor: '#f5f6f2' },
              }}
            >
              <ListItemText primary={menuItem.label} />
            </ListItem>
          ))}
        </List>
      )}
    </React.Fragment>
  );

  const drawer = (
    <Box sx={{ textAlign: 'left', px: 1 }}>
      <List>
        {navItems.map((item) => {
          if (item.menuName === 'about') {
            return renderDrawerMenu(item, aboutMenuItems, aboutOpen, () => setAboutOpen((prev) => !prev));
          }
          if (item.menuName === 'resource-center') {
            return renderDrawerMenu(item, resourceCenterMenuItems, resourceCenterOpen, () => setResourceCenterOpen((prev) => !prev));
          }
          return (
            <ListItem
              key={item.label}
              onClick={() => item.path && handleMenuItemClick(item.path)}
              sx={{
                cursor: 'pointer',
                minHeight: 48,
                '&:hover': {
                  backgroundColor: '#f5f6f2',
                },
              }}
            >
              <ListItemText primary={item.label} />
            </ListItem>
          );
        })}
        {/* Add Join to mobile menu */}
        <ListItem
          component={Link}
          to="/volunteer"
          sx={{
            cursor: 'pointer',
            minHeight: 44,
            '&:hover': {
              backgroundColor: '#f5f6f2',
            },
          }}
        >
          <ListItemText primary="JOIN" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ mb: 0 }}>
      <TopHeader position="fixed" scrolled={scrolled ? 1 : 0}>
        <Container maxWidth="lg" sx={{ p: 0 }}>
          <Toolbar
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: { xs: 'flex-start', md: 'flex-start' },
              px: { xs: 1, sm: 4 },
              height: { xs: '64px', md: '82px' },
              minHeight: { xs: '64px', md: '82px' },
            }}
          >
            <Logo
              src="/images/logo.png"
              alt="Devolution Empowerment Party Logo"
              onClick={handleLogoClick}
            />
            <Typography
              variant="h4"
              component="div"
              sx={{
                color: '#000',
                fontWeight: 700,
                textAlign: 'left',
                transition: 'all 180ms ease',
                fontSize: { xs: '0.78rem', sm: '1rem', md: '2rem' },
                lineHeight: 1.1,
                letterSpacing: 0,
                ml: { xs: 0, md: 0 },
              }}
            >
              DEVOLUTION EMPOWERMENT PARTY: THE BUS PARTY
            </Typography>
          </Toolbar>
        </Container>
      </TopHeader>
      
      <BottomHeader position="fixed" scrolled={scrolled ? 1 : 0}>
        <Container maxWidth="lg" sx={{ p: 0 }}>
          <Toolbar 
            sx={{ 
              height: '80px', 
              justifyContent: { xs: 'space-between', md: 'center' },
              alignItems: 'center',
              px: { xs: 1, md: 2 },
              minWidth: 0,
              overflow: 'visible',
            }}
          >
            {isMobile ? (
              <>
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{ mr: 2, color: 'primary.main', minWidth: 44, minHeight: 44 }}
                >
                  <MenuIcon />
                </IconButton>
                <JoinButton
                  component={Link}
                  to="/volunteer"
                  startIcon={<PersonAddIcon />}
                >
                  JOIN
                </JoinButton>
              </>
            ) : (
              <>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 0,
                    flexWrap: 'nowrap',
                    width: '100%',
                    minWidth: 0,
                  }}
                >
                  {navItems.map((item) => (
                    item.isMenu ? (
                      <Box
                        key={item.label}
                        onMouseEnter={() => setActiveMenu(item.menuName)}
                        onMouseLeave={handleClose}
                        sx={{
                          position: 'relative',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <NavButton
                          id={`${item.menuName}-button`}
                          aria-controls={`${item.menuName}-menu`}
                          aria-haspopup="true"
                          aria-expanded={activeMenu === item.menuName}
                          onClick={() => setActiveMenu(item.menuName)}
                          endIcon={<ArrowDropDownIcon fontSize="small" />}
                        >
                          {item.label}
                        </NavButton>
                        <Box
                          id={`${item.menuName}-menu`}
                          role="menu"
                          aria-labelledby={`${item.menuName}-button`}
                          aria-hidden={activeMenu !== item.menuName}
                          sx={{
                            position: 'absolute',
                            top: 'calc(100% - 1px)',
                            left: 0,
                            zIndex: theme.zIndex.modal,
                            minWidth: '220px',
                            py: 0,
                            backgroundColor: '#ffffff',
                            boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
                            opacity: activeMenu === item.menuName ? 1 : 0,
                            visibility: activeMenu === item.menuName ? 'visible' : 'hidden',
                            pointerEvents: activeMenu === item.menuName ? 'auto' : 'none',
                            transform: activeMenu === item.menuName ? 'translateY(0)' : 'translateY(-4px)',
                            transition: activeMenu === item.menuName
                              ? 'opacity 180ms ease, transform 180ms ease, visibility 0s'
                              : 'opacity 180ms ease, transform 180ms ease, visibility 0s linear 180ms',
                          }}
                        >
                          {(item.menuName === 'resource-center' ? resourceCenterMenuItems : aboutMenuItems).map((menuItem) => (
                            <StyledMenuItem
                              key={menuItem.path}
                              role="menuitem"
                              onClick={() => handleMenuItemClick(menuItem.path)}
                            >
                              {menuItem.label}
                            </StyledMenuItem>
                          ))}
                        </Box>
                      </Box>
                    ) : (
                      <NavButton
                        key={item.label}
                        component={Link}
                        to={item.path}
                      >
                        {item.label}
                      </NavButton>
                    )
                  ))}
                  <JoinButton
                    component={Link}
                    to="/volunteer"
                    startIcon={<PersonAddIcon />}
                    sx={{ ml: 1 }}
                  >
                    JOIN
                  </JoinButton>
                </Box>
              </>
            )}
          </Toolbar>
        </Container>
      </BottomHeader>

      <Box
        component="nav"
        sx={{
          width: { sm: 240 },
          flexShrink: { sm: 0 },
        }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: 240,
              backgroundColor: '#ffffff',
              width: 'min(320px, 88vw)',
              paddingTop: '144px',
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

    </Box>
  );
};

export default Header; 
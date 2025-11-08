import {
  Box,
  Flex,
  Button,
  useColorModeValue,
  Stack,
  useColorMode,
  Heading,
  IconButton,
} from '@chakra-ui/react';
import { MoonIcon, SunIcon } from '@chakra-ui/icons';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { colorMode, toggleColorMode } = useColorMode();
  const { user, logout } = useAuth();

  return (
    <Box bg={useColorModeValue('gray.100', 'gray.900')} px={4}>
      <Flex h={16} alignItems={'center'} justifyContent={'space-between'}>
        <RouterLink to="/">
          <Heading size="md">Product Compare</Heading>
        </RouterLink>

        <Flex alignItems={'center'}>
          <Stack direction={'row'} spacing={7}>
            <IconButton
              onClick={toggleColorMode}
              icon={colorMode === 'light' ? <MoonIcon /> : <SunIcon />}
              aria-label={'Toggle Color Mode'}
            />

            {user ? (
              <>
                <RouterLink to="/compare">
                  <Button variant="ghost">Compare Products</Button>
                </RouterLink>
                <Button onClick={logout}>Logout</Button>
              </>
            ) : (
              <>
                <RouterLink to="/login">
                  <Button variant="ghost">Login</Button>
                </RouterLink>
                <RouterLink to="/signup">
                  <Button colorScheme="blue">Sign Up</Button>
                </RouterLink>
              </>
            )}
          </Stack>
        </Flex>
      </Flex>
    </Box>
  );
}
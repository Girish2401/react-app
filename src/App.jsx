import { Box, Container, Heading } from '@chakra-ui/react'
import UserList from './components/UserList'

function App() {
  return (
    <Box minH="100vh" bg="gray.50" py={8}>
      <Container maxW="container.xl">
        <Heading as="h1" size="xl" mb={8} color="teal.600">
          AVIVO User Management
        </Heading>
        <UserList />
      </Container>
    </Box>
  )
}

export default App


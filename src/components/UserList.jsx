import { useState, useEffect } from 'react'
import {
  Box,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  HStack,
  IconButton,
  useToast,
  Spinner,
  Text,
  Alert,
  AlertIcon,
} from '@chakra-ui/react'
import { AddIcon, RepeatIcon, DeleteIcon } from '@chakra-ui/icons'
import axios from 'axios'
import SearchBar from './SearchBar'
import AddUserModal from './AddUserModal'
import { API_ENDPOINTS } from '../config/api'

const UserList = () => {
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const toast = useToast()

  // Fetch users from API
  const fetchUsers = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.get(API_ENDPOINTS.USERS)
      
      // Handle backend API response format: { success, total, users }
      if (response.data.success && response.data.users) {
        const userList = response.data.users || []
        setUsers(userList)
        setFilteredUsers(userList)
      } else {
        throw new Error('Invalid response format from API')
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 
                          err.response?.data?.error || 
                          err.message || 
                          'Failed to fetch users. Please try again.'
      
      setError(errorMessage)
      toast({
        title: 'Error',
        description: errorMessage,
        status: 'error',
        duration: 3000,
        isClosable: true,
      })
    } finally {
      setLoading(false)
    }
  }

  // Initial fetch
  useEffect(() => {
    fetchUsers()
  }, [])

  // Filter users based on search term
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredUsers(users)
      return
    }

    const term = searchTerm.toLowerCase()
    const filtered = users.filter((user) => {
      const name = `${user.firstName} ${user.lastName}`.toLowerCase()
      const company = user.company?.name?.toLowerCase() || ''
      const role = user.company?.title?.toLowerCase() || user.role?.toLowerCase() || ''
      const country = user.address?.country?.toLowerCase() || ''

      return (
        name.includes(term) ||
        company.includes(term) ||
        role.includes(term) ||
        country.includes(term)
      )
    })

    setFilteredUsers(filtered)
  }, [searchTerm, users])

  // Add user to local state
  const handleAddUser = (newUser) => {
    const userToAdd = {
      id: Date.now(), // Temporary ID for local users
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      company: {
        name: newUser.companyName,
        title: newUser.role,
      },
      address: {
        country: newUser.country,
      },
    }
    setUsers([...users, userToAdd])
    setIsModalOpen(false)
    toast({
      title: 'Success',
      description: 'User added successfully',
      status: 'success',
      duration: 2000,
      isClosable: true,
    })
  }

  // Delete user from local state
  const handleDeleteUser = (userId) => {
    setUsers(users.filter((user) => user.id !== userId))
    toast({
      title: 'Success',
      description: 'User deleted successfully',
      status: 'success',
      duration: 2000,
      isClosable: true,
    })
  }

  return (
    <Box>
      <HStack spacing={4} mb={6} justify="space-between">
        <Box flex={1}>
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        </Box>
        <HStack spacing={2}>
          <Button
            leftIcon={<RepeatIcon />}
            onClick={fetchUsers}
            isLoading={loading}
            colorScheme="blue"
          >
            Refresh
          </Button>
          <Button
            leftIcon={<AddIcon />}
            onClick={() => setIsModalOpen(true)}
            colorScheme="teal"
          >
            Add User
          </Button>
        </HStack>
      </HStack>

      {error && (
        <Alert status="error" mb={4}>
          <AlertIcon />
          {error}
        </Alert>
      )}

      {loading ? (
        <Box textAlign="center" py={10}>
          <Spinner size="xl" color="teal.500" />
          <Text mt={4}>Loading users...</Text>
        </Box>
      ) : (
        <TableContainer
          bg="white"
          borderRadius="md"
          border="1px solid"
          borderColor="gray.200"
          maxH="calc(100vh - 200px)"
          overflowY="auto"
          overflowX="auto"
        >
          <Table variant="simple" position="relative">
            <Thead
              bg="teal.500"
              position="sticky"
              top={0}
              zIndex={1}
            >
              <Tr>
                <Th color="white">Name</Th>
                <Th color="white">Company Name</Th>
                <Th color="white">Role</Th>
                <Th color="white">Country</Th>
                <Th color="white" textAlign="center">
                  Actions
                </Th>
              </Tr>
            </Thead>
            <Tbody>
              {filteredUsers.length === 0 ? (
                <Tr>
                  <Td colSpan={5} textAlign="center" py={8}>
                    <Text color="gray.500">
                      {searchTerm
                        ? 'No users found matching your search'
                        : 'No users available'}
                    </Text>
                  </Td>
                </Tr>
              ) : (
                filteredUsers.map((user) => (
                  <Tr key={user.id} _hover={{ bg: 'gray.50' }}>
                    <Td fontWeight="medium">
                      {user.firstName} {user.lastName}
                    </Td>
                    <Td>{user.company?.name || 'N/A'}</Td>
                    <Td>{user.company?.title || user.role || 'N/A'}</Td>
                    <Td>{user.address?.country || 'N/A'}</Td>
                    <Td textAlign="center">
                      <IconButton
                        icon={<DeleteIcon />}
                        colorScheme="red"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteUser(user.id)}
                        aria-label="Delete user"
                      />
                    </Td>
                  </Tr>
                ))
              )}
            </Tbody>
          </Table>
        </TableContainer>
      )}

      <AddUserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddUser}
      />
    </Box>
  )
}

export default UserList


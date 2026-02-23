import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Input,
  VStack,
  Text,
  Box,
} from '@chakra-ui/react'
import { useState } from 'react'

const AddUserModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    role: '',
    country: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (
      formData.firstName &&
      formData.lastName &&
      formData.companyName &&
      formData.role &&
      formData.country
    ) {
      onAdd(formData)
      setFormData({
        firstName: '',
        lastName: '',
        companyName: '',
        role: '',
        country: '',
      })
    }
  }

  const handleClose = () => {
    setFormData({
      firstName: '',
      lastName: '',
      companyName: '',
      role: '',
      country: '',
    })
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="md">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Add New User</ModalHeader>
        <ModalCloseButton />
        <form onSubmit={handleSubmit}>
          <ModalBody>
            <Box mb={4} p={3} bg="gray.50" borderRadius="md">
              <Text fontSize="sm" color="gray.600">
                Note: Only fields displayed in the table are added here due to time constraints. 
              </Text>
            </Box>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>First Name</FormLabel>
                <Input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Last Name</FormLabel>
                <Input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Company Name</FormLabel>
                <Input
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Enter company name"
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Role</FormLabel>
                <Input
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="Enter role/department"
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Country</FormLabel>
                <Input
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="Enter country"
                />
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={handleClose}>
              Cancel
            </Button>
            <Button
              colorScheme="teal"
              type="submit"
              isDisabled={
                !formData.firstName ||
                !formData.lastName ||
                !formData.companyName ||
                !formData.role ||
                !formData.country
              }
            >
              Add User
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  )
}

export default AddUserModal


import { Input, InputGroup, InputLeftElement } from '@chakra-ui/react'
import { SearchIcon } from '@chakra-ui/icons'

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <InputGroup>
      <InputLeftElement pointerEvents="none">
        <SearchIcon color="gray.300" />
      </InputLeftElement>
      <Input
        placeholder="Search by name, company, role, or country..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        bg="white"
        size="md"
      />
    </InputGroup>
  )
}

export default SearchBar


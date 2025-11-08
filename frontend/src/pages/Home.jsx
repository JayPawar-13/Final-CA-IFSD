import { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Box,
  Image,
  Text,
  VStack,
  Button,
  useToast,
  Heading,
  SimpleGrid,
  Input,
  InputGroup,
  InputLeftElement,
} from '@chakra-ui/react';
import { SearchIcon } from '@chakra-ui/icons';
import { useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProducts, setSelectedProducts] = useState([]);
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await productAPI.getProducts();
        setProducts(data);
      } catch (error) {
        toast({
          title: 'Error fetching products',
          description: error.message,
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
      }
    };
    fetchProducts();
  }, [toast]);

  const handleProductSelect = (product) => {
    if (selectedProducts.includes(product._id)) {
      setSelectedProducts(selectedProducts.filter(id => id !== product._id));
    } else if (selectedProducts.length < 3) {
      setSelectedProducts([...selectedProducts, product._id]);
    } else {
      toast({
        title: 'Maximum products selected',
        description: 'You can compare up to 3 products at a time',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleCompare = () => {
    if (selectedProducts.length < 2) {
      toast({
        title: 'Not enough products',
        description: 'Please select at least 2 products to compare',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    navigate('/compare', { state: { productIds: selectedProducts } });
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container maxW="container.xl" py={8}>
      <VStack spacing={8}>
        <Heading>Compare Products</Heading>
        
        <InputGroup maxW="600px">
          <InputLeftElement pointerEvents="none">
            <SearchIcon color="gray.300" />
          </InputLeftElement>
          <Input
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </InputGroup>

        {selectedProducts.length > 0 && (
          <Button
            colorScheme="blue"
            onClick={handleCompare}
          >
            Compare Selected ({selectedProducts.length})
          </Button>
        )}

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6} width="100%">
          {filteredProducts.map((product) => (
            <Box
              key={product._id}
              borderWidth="1px"
              borderRadius="lg"
              overflow="hidden"
              p={4}
              cursor="pointer"
              onClick={() => handleProductSelect(product)}
              bg={selectedProducts.includes(product._id) ? 'blue.50' : 'white'}
              _hover={{ shadow: 'md' }}
            >
              <Image
                src={product.image}
                alt={product.name}
                height="200px"
                width="100%"
                objectFit="cover"
              />
              <VStack mt={4} align="start" spacing={2}>
                <Text fontSize="xl" fontWeight="bold">{product.name}</Text>
                <Text color="gray.600">{product.brand}</Text>
                <Text fontWeight="bold" color="blue.600">
                  ${product.price}
                </Text>
              </VStack>
            </Box>
          ))}
        </SimpleGrid>
      </VStack>
    </Container>
  );
}
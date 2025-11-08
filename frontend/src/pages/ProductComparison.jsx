import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Container,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Image,
  Button,
  VStack,
  Heading,
  useToast,
  Text,
} from '@chakra-ui/react';
import { productAPI } from '../services/api';

export default function ProductComparison() {
  const [products, setProducts] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        if (!location.state?.productIds) {
          navigate('/');
          return;
        }

        const { data } = await productAPI.compareProducts(location.state.productIds);
        setProducts(data);
      } catch (error) {
        toast({
          title: 'Error fetching products',
          description: error.message,
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
        navigate('/');
      }
    };
    fetchProducts();
  }, [location.state, navigate, toast]);

  if (products.length === 0) {
    return null;
  }

  // Get all unique feature names across all products
  const allFeatures = Array.from(
    new Set(
      products.flatMap((product) =>
        product.features.map((feature) => feature.name)
      )
    )
  );

  return (
    <Container maxW="container.xl" py={8}>
      <VStack spacing={8}>
        <Heading>Product Comparison</Heading>
        
        <Button onClick={() => navigate('/')}>
          Back to Products
        </Button>

        <Table variant="simple">
          <Thead>
            <Tr>
              <Th>Feature</Th>
              {products.map((product) => (
                <Th key={product._id}>{product.name}</Th>
              ))}
            </Tr>
          </Thead>
          <Tbody>
            <Tr>
              <Td>Image</Td>
              {products.map((product) => (
                <Td key={product._id}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    height="100px"
                    objectFit="cover"
                  />
                </Td>
              ))}
            </Tr>
            <Tr>
              <Td>Brand</Td>
              {products.map((product) => (
                <Td key={product._id}>{product.brand}</Td>
              ))}
            </Tr>
            <Tr>
              <Td>Price</Td>
              {products.map((product) => (
                <Td key={product._id}>${product.price}</Td>
              ))}
            </Tr>
            <Tr>
              <Td>Rating</Td>
              {products.map((product) => (
                <Td key={product._id}>
                  {product.rating} ({product.numReviews} reviews)
                </Td>
              ))}
            </Tr>
            {allFeatures.map((featureName) => (
              <Tr key={featureName}>
                <Td>{featureName}</Td>
                {products.map((product) => {
                  const feature = product.features.find(
                    (f) => f.name === featureName
                  );
                  return (
                    <Td key={product._id}>
                      {feature ? feature.value : '-'}
                    </Td>
                  );
                })}
              </Tr>
            ))}
            <Tr>
              <Td>Description</Td>
              {products.map((product) => (
                <Td key={product._id}>
                  <Text noOfLines={3}>{product.description}</Text>
                </Td>
              ))}
            </Tr>
          </Tbody>
        </Table>
      </VStack>
    </Container>
  );
}
import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import ProductList from '../components/ProductList';
import { GET_ALL_PRODUCTS } from '../graphql/queries';

describe('ProductList', () => {
  const mocks = [
    {
      request: {
        query: GET_ALL_PRODUCTS,
        variables: { searchTerm: undefined },
      },
      result: {
        data: {
          getAllProducts: [
            {
              productId: '1',
              productName: 'Test Product 1',
              productCode: 'TEST001',
              cost: 10.0,
              sellingPrice: 20.0,
              quantity: 100,
              createdDate: '2024-01-01T00:00:00.000Z',
              updatedDate: '2024-01-01T00:00:00.000Z',
            },
            {
              productId: '2',
              productName: 'Test Product 2',
              productCode: 'TEST002',
              cost: 15.0,
              sellingPrice: 30.0,
              quantity: 50,
              createdDate: '2024-01-02T00:00:00.000Z',
              updatedDate: '2024-01-02T00:00:00.000Z',
            },
          ],
        },
      },
    },
  ];

  it('renders product list', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <ProductList />
      </MockedProvider>
    );

    // Initially shows loading state
    expect(screen.getByRole('progressbar')).toBeInTheDocument();

    // Wait for products to load
    await waitFor(() => {
      expect(screen.getByText('Test Product 1')).toBeInTheDocument();
      expect(screen.getByText('Test Product 2')).toBeInTheDocument();
    });
  });

  it('displays search input', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <ProductList />
      </MockedProvider>
    );

    const searchInput = screen.getByPlaceholderText(/search by product name or code/i);
    expect(searchInput).toBeInTheDocument();
  });

  it('displays product information correctly', async () => {
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <ProductList />
      </MockedProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('TEST001')).toBeInTheDocument();
      expect(screen.getByText('TEST002')).toBeInTheDocument();
    });
  });
});

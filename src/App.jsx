import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React from 'react'
import Todo from './Todo';
import Pagination from './Pagination';
 
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      {/* <Todo/>  */}
      <Pagination/>
    </QueryClientProvider>
  )
}

export default App
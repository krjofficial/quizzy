import { ChakraProvider, extendTheme } from '@chakra-ui/react';
import { AppProps } from 'next/app';
import { AuthProvider } from '../lib/auth';

// Define your custom theme here or import it
const theme = extendTheme({
  // Add your custom theme configuration here
  colors: {
    brand: {
      50: '#f7fafc',
      100: '#edf2f7',
      500: '#3182ce',
      // Add more colors as needed
    },
  },
  // Add other theme customizations
});

function App({ Component, pageProps }: AppProps) {
  return (
    <ChakraProvider theme={theme}>
      <AuthProvider>
        <Component {...pageProps} />
      </AuthProvider>
    </ChakraProvider>
  );
}

export default App;
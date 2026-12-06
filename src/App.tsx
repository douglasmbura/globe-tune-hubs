import { QueryClient } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { AppProviders } from './AppProviders';
import { AppRoutes } from './AppRoutes';

const queryClient = new QueryClient();

const App = () => (
  <BrowserRouter>
    <AppProviders queryClient={queryClient}>
      <AppRoutes />
    </AppProviders>
  </BrowserRouter>
);

export default App;

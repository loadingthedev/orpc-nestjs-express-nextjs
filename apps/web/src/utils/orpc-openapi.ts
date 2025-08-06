import { createORPCClient } from '@orpc/client';
import type { ContractRouterClient } from '@orpc/contract';
import type { JsonifiedClient } from '@orpc/openapi-client';
import { OpenAPILink } from '@orpc/openapi-client/fetch';
import { createTanstackQueryUtils } from '@orpc/tanstack-query';
import { QueryCache, QueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { router } from '@/app/planets/contract-router';

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => {
      toast.error(`Error: ${error.message}`, {
        action: {
          label: 'retry',
          onClick: () => {
            queryClient.invalidateQueries();
          },
        },
      });
    },
  }),
});

const link = new OpenAPILink(router, {
  url: 'http://localhost:3002/api',
  headers: () => ({}),
  fetch: (url, options) => {
    return fetch(url, {
      ...options,
      credentials: 'include',
    });
  },
});

const client: JsonifiedClient<ContractRouterClient<typeof router>> =
  createORPCClient(link);

export const orpc = createTanstackQueryUtils(client);

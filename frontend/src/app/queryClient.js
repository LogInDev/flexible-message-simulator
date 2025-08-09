import { QueryClient } from '@tanstack/react-query'
import React from 'react'

export const queryClient = new QueryClient({
    defaultOptions: {
        queries:{
            retry: 1,
            refetchOnWindowFocus: false,
            staleTime: 30_000,
            gcTime: 300_000,
        },
        mutations: { retry: 0},
    },
});

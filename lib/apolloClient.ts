import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

export const apolloClient = new ApolloClient({
  link: new HttpLink({
    uri: '/api/graphql', // your existing API
    credentials: 'include', // IMPORTANT if using cookies/session
  }),
  cache: new InMemoryCache(),
});

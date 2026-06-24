import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { ApolloClient, gql } from '@apollo/client'
import { HttpLink } from '@apollo/client'
import { InMemoryCache } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import "./App.css"

const client = new ApolloClient({
  link: new HttpLink({ uri: "https://flyby-router-demo.herokuapp.com/" }),
  cache: new InMemoryCache()
});

// {
//   client.query({
//     query: gql`
//       query GetLocations{
//         locations{
//           id
//           name
//           description
//           photo
//         }
//       }
//     `
//   }).then((res) => console.log(res));
// }


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </StrictMode>,
)

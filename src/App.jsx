import { gql } from "@apollo/client"
import { useQuery } from "@apollo/client/react";
import "./index.css"

const GET_LOCATIONS = gql`
  query GetLocations{
    locations {
      id
      name
      description
      photo
    }
  }
`;




function App() {
  return (
    <>
      <center><h1 style={{backgroundColor:'yellow',color:'red',fontStyle:'oblique'}}>Apollo Client Query</h1></center>
      <br />
      <DisplayLocations />
    </>
  )
}

function DisplayLocations() {
  const { loading, error, data } = useQuery(GET_LOCATIONS);
  if (loading) return <h1>Loading......</h1>
  if (error) return <h1>Error:{error.message}</h1>
  return <>
    {
      data.locations.map(({ id, name, description, photo }) => (
        <div key={id}>
          <h3>{name}</h3>
          <img width="400" height="250" alt="location ref" src={photo} />
          <br />
          <b>About this location</b>
          <p>{ description}</p>
        </div>
      ))
    }
  </>
}

export default App

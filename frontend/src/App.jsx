import { useState } from 'react'
import './App.scss'
import Text from './components/atoms/Text'
import Headline from './components/atoms/Headline.jsx'
import Image from './components/atoms/Image.jsx'
import Input from './components/atoms/Input.jsx'
import Searchbar from './components/molecules/Searchbar.jsx'

function App() {
  return (
    <div>
      <Text variant='primary-text'>Hello, world!</Text>
      <Text >Hello, world!</Text>
      <Text variant='secondary-text'>Hello, worl!</Text>
      <Headline level={1}>This is a primary H1 Headline</Headline>
      <Headline level={2}>This is a default H2 Headline</Headline>
      <Headline level={3}>This is a secondary H3 Headline</Headline>
      <Image variant='default-img' src="/images/join.png" alt="Placeholder Image" />
      <Input type='password' placeholder='Password...' />
      <Input variant='primary-input' placeholder='Primary Input' />
      <Input variant='secondary-input' placeholder='Secondary Input' />   
      <Searchbar placeholder='Search items...' buttonText='Search' onSearch={(query) => alert(`Searching for: ${query}`)} />   
    </div>
  )
}

export default App

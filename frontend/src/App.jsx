import { useState } from 'react'
import './App.scss'
import Text from './components/atoms/Text'
import Headline from './components/atoms/Headline.jsx'
import Image from './components/atoms/Image.jsx'

function App() {
  return (
    <div>
      <Text variant='primary'>Hello, world!</Text>
      <Text >Hello, world!</Text>
      <Text variant='secondary'>Hello, worl!</Text>
      <Headline level={1}>This is a primary H1 Headline</Headline>
      <Headline level={2}>This is a default H2 Headline</Headline>
      <Headline level={3}>This is a secondary H3 Headline</Headline>
      <Image variant='default' src="/images/Ich.jpg" alt="Placeholder Image" />      
    </div>
  )
}

export default App

import React from 'react'
import Dashboard from './Dashboard'

const Citizen = ({firstName, lastName}) => {
  return (
    <>
      <Dashboard firstName={firstName} lastName={lastName}/>  
    </>
  )
}

export default Citizen
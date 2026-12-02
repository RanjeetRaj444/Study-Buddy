import React, { useEffect, useState } from 'react'
import Navbar from './otherComponent/navbar'
import { styled } from 'styled-components'
import { Button, Spinner, useToast } from '@chakra-ui/react'
import { useSelector } from 'react-redux'
import api from '../../utils/api'

export default function Users() {
  const token = useSelector((store) => store.auth.token)
  const toast = useToast({ position: 'top' })
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  function getAllUsers() {
    setIsLoading(true)
    api
      .get('/user/all', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setUsers(res.data))
      .catch((err) => {
        toast({
          title: 'Could not load users',
          description: err.response?.data?.message || err.message,
          status: 'error',
          duration: 6000,
          isClosable: true,
        })
      })
      .finally(() => setIsLoading(false))
  }

  function toggleBlock(id) {
    api
      .patch(`/user/${id}/block`, {}, { headers: { Authorization: `Bearer ${token}` } })
      .then(() => getAllUsers())
      .catch((err) => {
        toast({
          title: 'Could not update user',
          description: err.response?.data?.message || err.message,
          status: 'error',
          duration: 6000,
          isClosable: true,
        })
      })
  }

  useEffect(() => {
    getAllUsers()
  }, [])

  return (
    <div>
      <Navbar Path={'Pages / Users'} RouteName={'User Preview'} />
      <Div>
        {isLoading ? (
          <Spinner thickness="4px" speed="0.65s" color="purple.500" size="xl" />
        ) : users.length === 0 ? (
          <p style={{ color: 'gray', textAlign: 'center' }}>No registered users yet.</p>
        ) : (
          <table className='usertable'>
            <thead>
              <tr>
                <td>Username</td>
                <td>Email</td>
                <td>Role</td>
                <td></td>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    {user.isBlocked ? (
                      <Button colorScheme='messenger' size='sm' onClick={() => toggleBlock(user._id)}>
                        Unblock
                      </Button>
                    ) : (
                      <Button colorScheme='red' size='sm' onClick={() => toggleBlock(user._id)}>
                        Block
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Div>
    </div>
  )
}

const Div = styled.div`

width: 100%;
height: 540px;
border-radius:10px;
background-color: white;
overflow-y: scroll;
padding:10px;

.usertable{
  width: 100%;
}
.usertable>thead{
  font-weight:700;
}
.usertable>thead>tr>td:nth-child(2){
  text-align: center;
}
.usertable>tbody>tr>td:nth-child(2){
  text-align: center;
}
.usertable>tbody>tr>td:nth-child(3){
  text-align: center;
}
.usertable>tbody>tr:hover{
  color:purple;
  cursor: pointer;
}
.usertable>tbody>tr>td:nth-child(4){
  text-align: end;
}


@media screen and (max-width:700px){
  height:610px;
}

@media screen and (max-width:500px){
  .usertable>tbody>tr{
    display:flex;
    flex-direction:column;
  }
  .usertable>thead{
    display:none;
  }
  .usertable>tbody>tr>td:nth-child(2),
  .usertable>tbody>tr>td:nth-child(3),
  .usertable>tbody>tr>td:nth-child(4){
    text-align: start;
  }
  .usertable>tbody>tr>td:nth-child(4)>button{
   margin-bottom:10px;
  }
}

`

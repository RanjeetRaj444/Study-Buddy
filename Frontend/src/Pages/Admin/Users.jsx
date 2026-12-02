import React, { useEffect, useMemo, useState } from 'react'
import Navbar from './otherComponent/navbar'
import { styled } from 'styled-components'
import { Button, Input, Spinner, useToast } from '@chakra-ui/react'
import { useSelector } from 'react-redux'
import api from '../../utils/api'

export default function Users() {
  const token = useSelector((store) => store.auth.token)
  const toast = useToast({ position: 'top' })
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')

  const authHeaders = { headers: { Authorization: `Bearer ${token}` } }

  function getAllUsers() {
    setIsLoading(true)
    api
      .get('/user/all', authHeaders)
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
      .patch(`/user/${id}/block`, {}, authHeaders)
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

  function toggleRole(id) {
    api
      .patch(`/user/${id}/role`, {}, authHeaders)
      .then(() => {
        toast({ title: 'Role updated.', status: 'success', duration: 3000 })
        getAllUsers()
      })
      .catch((err) => {
        toast({
          title: 'Could not update role',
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

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return users
    return users.filter(
      (u) => u.username?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q)
    )
  }, [users, search])

  const adminCount = users.filter((u) => u.role === 'admin').length
  const blockedCount = users.filter((u) => u.isBlocked).length

  function exportCsv() {
    const header = ['Username', 'Email', 'Role', 'Blocked', 'Current Streak', 'Joined']
    const rows = filtered.map((u) => [
      u.username,
      u.email,
      u.role,
      u.isBlocked ? 'Yes' : 'No',
      u.currentStreak ?? 0,
      u.createdAt ? new Date(u.createdAt).toISOString().slice(0, 10) : '',
    ])
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `studybuddy-users-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      <Navbar Path={'Pages / Users'} RouteName={'User Management'} />
      <Div>
        <div className='summaryRow'>
          <div className='summaryTile'>
            <span className='summaryValue'>{users.length}</span>
            <span className='summaryLabel'>Total users</span>
          </div>
          <div className='summaryTile'>
            <span className='summaryValue'>{adminCount}</span>
            <span className='summaryLabel'>Admins</span>
          </div>
          <div className='summaryTile'>
            <span className='summaryValue'>{blockedCount}</span>
            <span className='summaryLabel'>Blocked</span>
          </div>
        </div>

        <div className='toolbar'>
          <Input
            placeholder='Search by username or email...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            size='sm'
            maxW='320px'
            bg='var(--color-bg)'
          />
          <Button size='sm' variant='outline' onClick={exportCsv} isDisabled={filtered.length === 0}>
            Export CSV
          </Button>
        </div>

        {isLoading ? (
          <div className='centerBox'>
            <Spinner thickness="4px" speed="0.65s" color="purple.500" size="xl" />
          </div>
        ) : filtered.length === 0 ? (
          <p className='emptyMsg'>No users match.</p>
        ) : (
          <div className='tableWrap'>
            <table className='usertable'>
              <thead>
                <tr>
                  <td>User</td>
                  <td>Email</td>
                  <td>Role</td>
                  <td>Status</td>
                  <td></td>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user) => (
                  <tr key={user._id}>
                    <td>
                      <div className='userCell'>
                        <span className='avatarBadge'>{(user.username || user.email || '?').charAt(0).toUpperCase()}</span>
                        <span>{user.username}</span>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <span className={user.role === 'admin' ? 'roleBadge admin' : 'roleBadge'}>{user.role}</span>
                    </td>
                    <td>
                      <span className={user.isBlocked ? 'statusBadge blocked' : 'statusBadge active'}>
                        {user.isBlocked ? 'Blocked' : 'Active'}
                      </span>
                    </td>
                    <td>
                      <div className='actionsCell'>
                        <Button variant='outline' size='xs' onClick={() => toggleRole(user._id)}>
                          {user.role === 'admin' ? 'Demote' : 'Make admin'}
                        </Button>
                        {user.isBlocked ? (
                          <Button colorScheme='messenger' size='xs' onClick={() => toggleBlock(user._id)}>
                            Unblock
                          </Button>
                        ) : (
                          <Button colorScheme='red' size='xs' onClick={() => toggleBlock(user._id)}>
                            Block
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Div>
    </div>
  )
}

const Div = styled.div`
width: 100%;
border-radius: var(--radius-md);
background-color: var(--color-surface);
border: 1px solid var(--color-border);
padding: 18px;

.summaryRow{
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 16px;
}
.summaryTile{
  display: flex;
  flex-direction: column;
  gap: 2px;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 12px 14px;
}
.summaryValue{
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--color-text);
}
.summaryLabel{
  font-size: 0.78rem;
  color: var(--color-muted);
}
.toolbar{
  margin-bottom: 14px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.centerBox{
  display: flex;
  justify-content: center;
  padding: 40px 0;
}
.emptyMsg{
  color: var(--color-muted);
  text-align: center;
  padding: 30px 0;
}
.tableWrap{
  max-height: 520px;
  overflow-y: auto;
}
.usertable{
  width: 100%;
  border-collapse: collapse;
}
.usertable>thead{
  font-weight:700;
  color: var(--color-muted);
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.usertable>thead>tr>td{
  padding: 8px 10px;
  border-bottom: 1px solid var(--color-border);
}
.usertable>tbody>tr>td{
  padding: 10px 10px;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text);
  font-size: 0.9rem;
}
.usertable>tbody>tr:hover{
  background-color: var(--color-bg);
}
.userCell{
  display: flex;
  align-items: center;
  gap: 10px;
}
.avatarBadge{
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-primary-light);
  color: var(--color-primary-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.8rem;
  flex-shrink: 0;
}
.roleBadge{
  display: inline-block;
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  font-size: 0.75rem;
  text-transform: capitalize;
  color: var(--color-muted);
}
.roleBadge.admin{
  background: var(--color-primary-light);
  color: var(--color-primary-dark);
  border-color: transparent;
}
.statusBadge{
  display: inline-block;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
}
.statusBadge.active{
  background: rgba(45, 164, 78, 0.15);
  color: #2b8a3e;
}
.statusBadge.blocked{
  background: rgba(224, 49, 49, 0.12);
  color: #c92a2a;
}
.actionsCell{
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  flex-wrap: wrap;
}

@media screen and (max-width:700px){
  .summaryRow{
    grid-template-columns: 1fr 1fr;
  }
}

@media screen and (max-width:600px){
  .usertable>thead{
    display:none;
  }
  .usertable>tbody>tr{
    display:flex;
    flex-direction:column;
    padding: 10px 0;
  }
  .usertable>tbody>tr>td{
    border-bottom: none;
    padding: 4px 0;
  }
  .actionsCell{
    justify-content: flex-start;
  }
}

`

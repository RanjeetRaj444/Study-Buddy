import React, { useEffect, useMemo, useState } from 'react'

import Navbar from './otherComponent/navbar'
import { styled } from 'styled-components'
import { Select, Spinner, useToast } from '@chakra-ui/react'
import { MdLocalFireDepartment } from 'react-icons/md'
import { useSelector } from 'react-redux'
import api from '../../utils/api'

function timeAgo(dateStr) {
  if (!dateStr) return 'Never'
  const diffMs = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diffMs / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}d ago`
  return new Date(dateStr).toLocaleDateString()
}

export default function UserLog() {
  const token = useSelector((store) => store.auth.token)
  const toast = useToast({ position: 'top' })
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [sortBy, setSortBy] = useState('recentActivity')

  useEffect(() => {
    api
      .get('/user/all', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setUsers(res.data))
      .catch((err) => {
        toast({
          title: 'Could not load user log',
          description: err.response?.data?.message || err.message,
          status: 'error',
          duration: 6000,
          isClosable: true,
        })
      })
      .finally(() => setIsLoading(false))
  }, [])

  const sorted = useMemo(() => {
    const copy = [...users]
    if (sortBy === 'recentActivity') {
      copy.sort((a, b) => new Date(b.lastActiveDate || 0) - new Date(a.lastActiveDate || 0))
    } else if (sortBy === 'newest') {
      copy.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    } else if (sortBy === 'streak') {
      copy.sort((a, b) => (b.currentStreak || 0) - (a.currentStreak || 0))
    }
    return copy
  }, [users, sortBy])

  const activeToday = users.filter((u) => {
    if (!u.lastActiveDate) return false
    const diff = Date.now() - new Date(u.lastActiveDate).getTime()
    return diff < 24 * 60 * 60 * 1000
  }).length

  const withStreak = users.filter((u) => (u.currentStreak || 0) > 0).length

  return (
    <div>
      <Navbar Path={'Pages / UsersLog'} RouteName={'Activity Log'} />
      <Div>
        <div className='summaryRow'>
          <div className='summaryTile'>
            <span className='summaryValue'>{users.length}</span>
            <span className='summaryLabel'>Total signups</span>
          </div>
          <div className='summaryTile'>
            <span className='summaryValue'>{activeToday}</span>
            <span className='summaryLabel'>Active in 24h</span>
          </div>
          <div className='summaryTile'>
            <span className='summaryValue'>{withStreak}</span>
            <span className='summaryLabel'>On a streak</span>
          </div>
        </div>

        <div className='toolbar'>
          <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)} size='sm' maxW='220px' bg='var(--color-bg)'>
            <option value='recentActivity'>Sort: recent activity</option>
            <option value='newest'>Sort: newest signup</option>
            <option value='streak'>Sort: longest current streak</option>
          </Select>
        </div>

        {isLoading ? (
          <div className='centerBox'>
            <Spinner thickness="4px" speed="0.65s" color="purple.500" size="xl" />
          </div>
        ) : sorted.length === 0 ? (
          <p className='emptyMsg'>No signups recorded yet.</p>
        ) : (
          <div className='tableWrap'>
            <table className='usertable'>
              <thead>
                <tr>
                  <td>User</td>
                  <td>Joined</td>
                  <td>Last active</td>
                  <td>Streak</td>
                  <td></td>
                </tr>
              </thead>
              <tbody>
                {sorted.map((user) => (
                  <tr key={user._id}>
                    <td>
                      <div className='userCell'>
                        <strong>{user.username}</strong>
                        <span className='emailSub'>{user.email}</span>
                      </div>
                    </td>
                    <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</td>
                    <td>{timeAgo(user.lastActiveDate)}</td>
                    <td>
                      {user.currentStreak > 0 ? (
                        <span className='streakCell'>
                          <MdLocalFireDepartment color='#ff6b35' /> {user.currentStreak}
                        </span>
                      ) : (
                        <span className='streakCell dim'>—</span>
                      )}
                    </td>
                    <td>
                      {user.role === 'admin' ? (
                        <span className='statusBadge admin'>Admin</span>
                      ) : user.isBlocked ? (
                        <span className='statusBadge blocked'>Blocked</span>
                      ) : (
                        <span className='statusBadge active'>Active</span>
                      )}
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
  flex-direction: column;
}
.emailSub{
  font-size: 0.78rem;
  color: var(--color-muted);
}
.streakCell{
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 700;
}
.streakCell.dim{
  color: var(--color-muted);
  font-weight: 400;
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
.statusBadge.admin{
  background: var(--color-primary-light);
  color: var(--color-primary-dark);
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
    padding: 3px 0;
  }
}

`

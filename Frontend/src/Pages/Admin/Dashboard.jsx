import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from './otherComponent/navbar'
import styled from 'styled-components'
import { Spinner } from '@chakra-ui/react'
import { MdQuestionAnswer, MdMenuBook, MdCategory, MdGroup, MdPersonAdd, MdBlock } from 'react-icons/md'
import { useSelector } from 'react-redux'
import api from '../../utils/api'

function titleCase(s) {
  return s.replace(/\b\w/g, (c) => c.toUpperCase())
}

function timeAgo(dateStr) {
  if (!dateStr) return '—'
  const diffMs = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diffMs / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export default function Dashboard() {
  const token = useSelector((store) => store.auth.token)

  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/books/stats/overview', { headers: { Authorization: `Bearer ${token}` } }),
      api.get('/user/all', { headers: { Authorization: `Bearer ${token}` } }),
    ])
      .then(([statsRes, usersRes]) => {
        setStats(statsRes.data)
        setUsers(usersRes.data)
      })
      .catch((err) => console.log(err))
      .finally(() => setIsLoading(false))
  }, [])

  const subjectRows = stats
    ? Object.keys(stats.bySubject)
        .map((s) => ({
          key: s,
          label: titleCase(s),
          books: stats.bySubject[s].books,
          questions: stats.bySubject[s].questions,
        }))
        .sort((a, b) => b.questions - a.questions)
    : []
  const maxQuestions = subjectRows.length ? subjectRows[0].questions : 1

  const recentSignups = useMemo(
    () => [...users].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0, 6),
    [users]
  )
  const blockedCount = users.filter((u) => u.isBlocked).length

  function exportSubjectsCsv() {
    const header = ['Subject', 'Books', 'Questions']
    const rows = subjectRows.map((r) => [r.label, r.books, r.questions])
    const csv = [header, ...rows].map((row) => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `studybuddy-subjects-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const kpis = [
    { label: 'Total Questions', value: stats?.totalQuestions, icon: MdQuestionAnswer },
    { label: 'Total Books', value: stats?.totalBooks, icon: MdMenuBook },
    { label: 'Subjects', value: subjectRows.length, icon: MdCategory },
    { label: 'Registered Users', value: users.length, icon: MdGroup },
  ]

  return (
    <div>
      <Navbar Path={'Pages / Dashboard'} RouteName={'Overview'} />
      {isLoading ? (
        <div className='centerBox'>
          <Spinner thickness="4px" speed="0.65s" color="purple.500" size="xl" />
        </div>
      ) : (
        <Div>
          <div className='kpiRow'>
            {kpis.map(({ label, value, icon: Icon }) => (
              <div className='kpiTile' key={label}>
                <span className='kpiIcon'><Icon /></span>
                <div className='kpiTextCol'>
                  <span className='kpiValue'>{value ?? '—'}</span>
                  <span className='kpiLabel'>{label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className='mainGrid'>
            <div className='rankedBars'>
              <div className='rankedBarsHeader'>
                <h3>Questions by subject</h3>
                <button className='exportLink' onClick={exportSubjectsCsv}>Export CSV</button>
              </div>
              <div className='rankedBarsList'>
                {subjectRows.map((row) => (
                  <div className='rankedBarRow' key={row.key}>
                    <span className='rankedBarLabel'>{row.label}</span>
                    <div className='rankedBarTrack'>
                      <div
                        className='rankedBarFill'
                        style={{ width: `${Math.max(4, (row.questions / maxQuestions) * 100)}%` }}
                      />
                    </div>
                    <span className='rankedBarValue'>{row.questions}</span>
                    <span className='rankedBarBooks'>{row.books} {row.books === 1 ? 'book' : 'books'}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className='sideCol'>
              <div className='panel'>
                <div className='panelHeader'>
                  <h3>Recent signups</h3>
                  <Link to='/admin/userLog' className='panelLink'>View all</Link>
                </div>
                {recentSignups.length === 0 ? (
                  <p className='panelEmpty'>No users yet.</p>
                ) : (
                  <div className='signupList'>
                    {recentSignups.map((u) => (
                      <div className='signupRow' key={u._id}>
                        <span className='avatarBadge'>{(u.username || u.email || '?').charAt(0).toUpperCase()}</span>
                        <div className='signupInfo'>
                          <span className='signupName'>{u.username}</span>
                          <span className='signupTime'>{timeAgo(u.createdAt)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className='panel'>
                <h3>Quick actions</h3>
                <div className='quickLinks'>
                  <Link to='/admin/product' className='quickLink'>
                    <MdMenuBook /> Manage content
                  </Link>
                  <Link to='/admin/users' className='quickLink'>
                    <MdPersonAdd /> Manage users
                  </Link>
                  <Link to='/admin/userLog' className='quickLink'>
                    <MdGroup /> View activity log
                  </Link>
                  {blockedCount > 0 && (
                    <div className='quickLink warn'>
                      <MdBlock /> {blockedCount} blocked {blockedCount === 1 ? 'user' : 'users'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Div>
      )}
    </div>
  )
}

const Div = styled.div`
display: flex;
flex-direction: column;
gap: 18px;

.centerBox{
  display: flex;
  justify-content: center;
  padding: 60px 0;
}
.kpiRow{
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}
.kpiTile{
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 16px;
}
.kpiIcon{
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: var(--color-primary-light);
  color: var(--color-primary-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  flex-shrink: 0;
}
.kpiTextCol{
  display: flex;
  flex-direction: column;
}
.kpiValue{
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--color-text);
}
.kpiLabel{
  font-size: 0.78rem;
  color: var(--color-muted);
}

.mainGrid{
  display: grid;
  grid-template-columns: 62% 1fr;
  gap: 18px;
  align-items: start;
}

.rankedBars, .panel{
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 20px 22px;
}
.rankedBarsHeader, .panelHeader{
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 14px;
}
.rankedBarsHeader>h3, .panelHeader>h3, .panel>h3{
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--color-text);
  margin-bottom: 14px;
}
.panelHeader>h3{
  margin-bottom: 0;
}
.rankedBarsHeader>span{
  font-size: 0.8rem;
  color: var(--color-muted);
}
.panelLink{
  font-size: 0.8rem;
  color: var(--color-primary);
  font-weight: 600;
}
.exportLink{
  background: none;
  border: none;
  font-size: 0.8rem;
  color: var(--color-primary);
  font-weight: 600;
  cursor: pointer;
}
.exportLink:hover{
  text-decoration: underline;
}
.rankedBarsList{
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 440px;
  overflow-y: auto;
  padding-right: 4px;
}
.rankedBarRow{
  display: grid;
  grid-template-columns: 150px 1fr 40px 60px;
  align-items: center;
  gap: 10px;
}
.rankedBarLabel{
  font-size: 0.85rem;
  color: var(--color-text);
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.rankedBarTrack{
  background: var(--color-bg);
  border-radius: 6px;
  height: 10px;
  overflow: hidden;
}
.rankedBarFill{
  background: var(--color-primary);
  height: 100%;
  border-radius: 6px;
}
.rankedBarValue{
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--color-text);
  text-align: right;
}
.rankedBarBooks{
  font-size: 0.72rem;
  color: var(--color-muted);
  white-space: nowrap;
}

.sideCol{
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.panelEmpty{
  color: var(--color-muted);
  font-size: 0.85rem;
}
.signupList{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.signupRow{
  display: flex;
  align-items: center;
  gap: 10px;
}
.avatarBadge{
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--color-primary-light);
  color: var(--color-primary-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.85rem;
  flex-shrink: 0;
}
.signupInfo{
  display: flex;
  flex-direction: column;
}
.signupName{
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--color-text);
}
.signupTime{
  font-size: 0.72rem;
  color: var(--color-muted);
}

.quickLinks{
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.quickLink{
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--color-text);
  transition: background-color 0.15s ease;
}
.quickLink:hover{
  background: var(--color-primary-light);
  color: var(--color-primary-dark);
}
.quickLink.warn{
  color: #c92a2a;
  background: rgba(224, 49, 49, 0.08);
  border-color: transparent;
}

@media screen and (max-width: 1250px){
  .kpiRow{
    grid-template-columns: repeat(2, 1fr);
  }
  .mainGrid{
    grid-template-columns: 1fr;
  }
}
@media screen and (max-width: 500px){
  .rankedBarRow{
    grid-template-columns: 90px 1fr 32px 50px;
  }
}

`

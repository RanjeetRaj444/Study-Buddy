import React, { useEffect, useRef, useState } from 'react'
import Navbar from './otherComponent/navbar'
import styled from 'styled-components'
import { LineChart } from './otherComponent/LineChart'
import { PieChart } from './otherComponent/PieChart'
import { BarChart } from './otherComponent/BarChart'
import { Stat, StatLabel, StatNumber, Spinner } from '@chakra-ui/react'
import { useSelector } from 'react-redux'
import api from '../../utils/api'

const SUBJECT_LABELS = { biology: 'Biology', chemistry: 'Chemistry', physics: 'Physics' }

export default function Dashboard() {
  const token = useSelector((store) => store.auth.token)

  const [Todos, setTodos] = useState(JSON.parse(localStorage.getItem('todos')) || [])
  const TodoTitle = useRef('')

  const [stats, setStats] = useState(null)
  const [userCount, setUserCount] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/books/stats/overview', { headers: { Authorization: `Bearer ${token}` } }),
      api.get('/user/all', { headers: { Authorization: `Bearer ${token}` } }),
    ])
      .then(([statsRes, usersRes]) => {
        setStats(statsRes.data)
        setUserCount(usersRes.data.length)
      })
      .catch((err) => console.log(err))
      .finally(() => setIsLoading(false))
  }, [])

  function AddTodos() {
    if (TodoTitle.current === '') {
      alert('Please Enter a Title')
    } else {
      localStorage.setItem('adminTodo',JSON.stringify([...Todos, { title: TodoTitle.current, status: false }]))
      setTodos([...Todos, { title: TodoTitle.current, status: false }])
      localStorage.setItem('todos', JSON.stringify([...Todos, { title: TodoTitle.current, status: false }]))
    }
  }

  function UpdateTodos(title) {
    let newData = Todos.map((todo) => todo.title === title ? { "title": todo.title, "status": !todo.status } : todo)
    localStorage.setItem('todos',JSON.stringify(newData))
    setTodos(newData)
    localStorage.setItem('adminTodo',JSON.stringify(newData))
  }

  const subjects = stats ? Object.keys(stats.bySubject) : []
  const barData = [
    ['Subject', 'Questions'],
    ...subjects.map((s) => [SUBJECT_LABELS[s] || s, stats.bySubject[s].questions]),
  ]
  const pieData = [
    ['Subject', 'Books'],
    ...subjects.map((s) => [SUBJECT_LABELS[s] || s, stats.bySubject[s].books]),
  ]
  const lineData = [
    ['Subject', 'Books', 'Questions'],
    ...subjects.map((s) => [SUBJECT_LABELS[s] || s, stats.bySubject[s].books, stats.bySubject[s].questions]),
  ]

  return (
    <div>
      <Navbar Path={'Pages / Dashboard'} RouteName={'Main Dashboard'} />
      <Div className='admin_dashboard_Div'>
        <div className='chart_Div'>
          {isLoading ? (
            <Spinner thickness="4px" speed="0.65s" color="purple.500" size="xl" />
          ) : (
            <>
              <div className='lineChart_Div'>
                <LineChart data={lineData} options={{ title: 'Books & Questions by Subject', legend: { position: 'bottom' } }} />
              </div>
              <div className='smallChats'>
                <div className='pollChat'>
                  <PieChart data={pieData} options={{ title: 'Books by Subject', colors: ['#4d4dec', '#2b8a3e', '#e67700'] }} />
                </div>
                <div className='pieChat'>
                  <BarChart data={barData} options={{ chart: { title: 'Questions by Subject' } }} />
                </div>
              </div>
            </>
          )}
        </div>

        <div className='stats_Div'>
          <div className='adminStats'>
            <Stat bg='white' borderRadius='10px' textAlign={'center'}>
              <StatLabel>Total Questions</StatLabel>
              <StatNumber fontSize={'22px'}>{stats?.totalQuestions ?? '—'}</StatNumber>
            </Stat>
            <Stat bg='white' borderRadius='10px' textAlign={'center'}>
              <StatLabel>Total Books</StatLabel>
              <StatNumber fontSize={'22px'}>{stats?.totalBooks ?? '—'}</StatNumber>
            </Stat>
            <Stat bg='white' borderRadius='10px' textAlign={'center'}>
              <StatLabel>Registered Users</StatLabel>
              <StatNumber fontSize={'22px'}>{userCount ?? '—'}</StatNumber>
            </Stat>
          </div>

          <div className='AddTodo'>
            <input type="text" onChange={(e) => TodoTitle.current=e.target.value} />
            <button onClick={() => AddTodos()}>ADD Todo</button>
          </div>

          <div className='AdminTodoList'>
            <div>
              {Todos.length === 0 ? <p style={{color:'gray'}}>No New Todo Added</p> :
                Todos?.map((todo) => <div className='todosItem' key={todo.title}>
                  <input type="checkbox" checked={todo.status} onChange={() => UpdateTodos(todo.title)} />
                  <span>{todo.title}</span>
                </div>)
              }
            </div>
          </div>
        </div>
      </Div>
    </div>
  )
}

const Div = styled.div`
display: grid;
grid-template-columns: 60% 38%;
justify-content: space-between;

.lineChart_Div{
  border-radius:10px;
  overflow: hidden;
  margin-bottom:15px;
}
.smallChats{
  display: grid;
  grid-template-columns: 49% 49%;
  justify-content: space-between;
}
.smallChats>div{
  border-radius:10px;
  overflow: hidden;
  height:220px;
}
.pieChat{
  padding:5px;
  background-color: white;
}
.adminStats{
  display: grid;
  grid-template-columns: repeat(3, 31%);
  justify-content: space-around;
  gap: 8px;
}
.AdminTodoList{
  background-color: white;
  border-radius:10px;
  height:350px;
  margin:auto;
  width:95%;
  margin-top:20px;
  overflow-y:scroll;
  padding:10px;
}

.AddTodo{
  margin: 10px 0px;
  display: flex;
  width: 95%;
  margin:auto;
  margin-top:20px;
  flex-direction: column;
}
.AddTodo>button{
   width:100%;
   background-color: purple;
   color:white;
}
.AddTodo>input{
   padding-left:15px;
   border:2px solid purple;
}
.todosItem{
  display:grid;
  grid-template-columns: 10% 80%;
  justify-content: space-around;
  text-align: start;
  align-items:center;
  margin-top:5px;
}
.todosItem>input{
   height:15px;
}

@media screen and (max-width: 1250px){
  display: grid;
  grid-template-columns: 61% 38%;

}
@media screen and (max-width: 700px){
 display:flex;
 flex-direction: column;
 gap:20px;

}
@media screen and (max-width: 500px){
  .smallChats{
    display:flex;
    flex-direction: column;
    gap:20px;
  }
  .adminStats{
    grid-template-columns: repeat(3, 31%);
  }
}

`

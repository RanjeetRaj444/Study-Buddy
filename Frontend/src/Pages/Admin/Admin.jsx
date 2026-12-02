import React from 'react'
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import { MdDashboard, MdOutlineInventory2, MdGroup, MdVerifiedUser } from 'react-icons/md'
import Dashboard from './Dashboard'
import Product from './Product'
import Users from './Users'
import UserLog from './UserLog'
import logo from '../../Assets/studybuddy_logo.png'
import style from './Admin.module.css'

const NAV_ITEMS = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: MdDashboard },
    { to: '/admin/product', label: 'Content', icon: MdOutlineInventory2 },
    { to: '/admin/users', label: 'Users', icon: MdGroup },
    { to: '/admin/userLog', label: 'User Log', icon: MdVerifiedUser },
]

export default function Admin() {
    const Navigate = useNavigate()

    return (
        <div className={style.adminPageDiv}>
            <div className={style.homeDiv}>
                <nav className={style.NavDiv}>
                    <div className={style.logoDiv} onClick={() => Navigate('/')}>
                        <img src={logo} alt="Study Buddy" />
                        <span>StudyBuddy</span>
                    </div>
                    <div className={style.navSectionLabel}>Main</div>
                    {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                        <NavLink
                            key={to}
                            className={({ isActive }) => (isActive ? style.Active : style.notActive)}
                            to={to}
                        >
                            <span className={style.navIcon}>
                                <Icon />
                            </span>
                            <span>{label}</span>
                        </NavLink>
                    ))}
                    <div className={style.sidebarFooter}>StudyBuddy Admin</div>
                </nav>
                <div className={style.rightDiv}>
                    <Routes>
                        <Route exact path='/dashboard' element={<Dashboard />} />
                        <Route path='/product' element={<Product />} />
                        <Route path='/users' element={<Users />} />
                        <Route path='/userLog' element={<UserLog />} />
                    </Routes>
                </div>
            </div>
        </div>
    )
}

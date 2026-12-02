import React from 'react'
import { styled } from 'styled-components'
import { Avatar, Button, Popover, PopoverArrow, PopoverBody, PopoverCloseButton, PopoverContent, PopoverTrigger, Text } from '@chakra-ui/react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { MdOpenInNew } from 'react-icons/md'
import { LOGOUT_SUCCESS } from '../../../Redux/Login_Signup/actionType'

export default function Navbar({ RouteName, Path }) {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const user = useSelector((store) => store.auth.user)

    function handleLogout() {
        dispatch({ type: LOGOUT_SUCCESS })
        navigate('/')
    }

    const initial = (user?.username || user?.email || 'A').charAt(0).toUpperCase()

    return (
        <Div>
            <div className='routeName'>
                <p>{Path}</p>
                <h3>{RouteName}</h3>
            </div>
            <div className='profileSection'>
                <Button
                    size='sm'
                    variant='ghost'
                    leftIcon={<MdOpenInNew />}
                    onClick={() => navigate('/')}
                    className='viewSiteBtn'
                >
                    View site
                </Button>
                <Popover placement='bottom-end'>
                    <PopoverTrigger>
                        <button className='avatarBtn'>
                            <Avatar size='sm' bg='var(--color-primary)' name={user?.username || user?.email} />
                        </button>
                    </PopoverTrigger>
                    <PopoverContent width={'220px'}>
                        <PopoverArrow />
                        <PopoverCloseButton />
                        <PopoverBody>
                            <div style={{ display: 'flex', gap: '2px', flexDirection: 'column', marginTop: '18px', marginBottom: '6px' }}>
                                <Text fontWeight='bold' fontSize='sm'>{user?.username || 'Admin'}</Text>
                                <Text fontSize='xs' color='gray.500'>{user?.email}</Text>
                            </div>
                            <div style={{ display: 'flex', gap: '10px', flexDirection: 'column', marginTop: '10px' }}>
                                <Button size='sm' colorScheme='red' variant='outline' onClick={handleLogout}>Logout</Button>
                            </div>
                        </PopoverBody>
                    </PopoverContent>
                </Popover>
            </div>
        </Div>
    )
}

const Div = styled.div`
display: flex;
justify-content: space-between;
align-items: center;
margin-bottom: 20px;

.routeName{
    display: flex;
    flex-direction: column;
    padding: 5px 10px;
}
.routeName>p{
   font-size:13px;
   color: var(--color-muted);
   text-align: start;
   text-transform: uppercase;
   letter-spacing: 0.04em;
}
.routeName>h3{
   font-size:24px;
   font-weight:800;
   color: var(--color-text);
   font-family: var(--font-heading);
}
.profileSection{
   display: flex;
   align-items: center;
   gap: 10px;
}
.viewSiteBtn{
   color: var(--color-muted);
}
.avatarBtn{
   border: none;
   background: none;
   cursor: pointer;
   border-radius: 50%;
   line-height: 0;
}

@media screen and (max-width:500px){
    .routeName>h3{
        font-size:19px;
     }
     .viewSiteBtn{
        display: none;
     }
}

`

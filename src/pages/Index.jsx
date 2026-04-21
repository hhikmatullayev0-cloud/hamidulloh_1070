import React from 'react'
import skyl from "./assets/ckyl.png"
import { Link } from 'react-router-dom'
const Index = () => {
    return (
        <div>
            <header>
                <nav className='flex items-center'>
                    <img src={skyl} alt="" />
                    <h1 className='ml-35 text-black'>+7 994 0000 266</h1>
                    <ul className='flex gap-10 ml-20 text-gray-600'>
                        <Link to='/first'>Категория B</Link>
                        <Link to='/about'>Цена</Link>
                        <Link to='/contact'>Контакты</Link>
                        <Link to='/index'>Записаться</Link>
                        <li>Документы</li>
                    </ul>
                    <p className='ml-20 text-gray-600'>Лицензия</p>
                </nav>

                <h1>bu index</h1>
            </header>
        </div>
    )
}

export default Index
import { FC } from "react";
import "../sass/main.scss"

import { useMutation } from "@tanstack/react-query"

import { useNavigate } from "react-router-dom"
import Loading from "../src/components/Loading";
import ErrorMessage from "../src/components/ErrorMessage";

const MainPage: FC = () => {
    const insertFetch = async (): Promise<string | never> => {
        const req = await fetch('/api/insert-students', { method: 'POST' })
        const data: { message: string } = await req.json();

        if(!req.ok) throw new Error(data.message || 'Ошибка сервера')
        
        return data.message
    }

    const navigate = useNavigate()
    const mutation = useMutation({
        mutationKey: ['insert-strudents'],
        mutationFn: insertFetch
    })

    const goToDatabase = () => {
        navigate('/database')
    }

    const insertDatabase = async () => {
        mutation.mutate()
    }

    return (
        <div id="main_page">
           <h1>Добро пожаловать в базу данных</h1>
           <h2>Пользователей прошу ознакомиться с файлом <code>"ЧИТАТЬ ПОЛЬЗОВАТЕЛЯМ.txt"</code> в корне проекта</h2>
           <div id="buttons">
            <button onClick={goToDatabase} id="to_database_button" type="button">Перейти к базе данных</button>
            <button onClick={insertDatabase} type="button">Заполнить базу данных новыми участниками</button>
           </div>
           { mutation.isPending && <Loading /> }
           { mutation.isError && <ErrorMessage>{mutation.error.message}</ErrorMessage> }
           { mutation.data && <p style={{ fontSize: 20, color: "green", fontFamily: 'Arial' }}>{mutation.data}</p> }
        </div>
    )
}

export default MainPage
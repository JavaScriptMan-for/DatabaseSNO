import "../sass/database.scss"
import { FC, useEffect } from "react";
import { useAppSelector } from "../store/store"
import { useSearchParams } from "react-router-dom"

import { useQuery } from "@tanstack/react-query"
import { IGetStudents } from "../types/server_data.type"
import { Student } from "../types/students.type"

import StudentItem from "../src/components/StudentItem"
import PagesHrefs from "../src/components/PagesHrefs"
import Loading from "../src/components/Loading"
import ErrorMessage from "../src/components/ErrorMessage";


const DatabasePage: FC = () => {
    const [params, setParams] = useSearchParams()
    const page = useAppSelector(state => state.main_slice.page_state)

    const getStudents = async (): Promise<IGetStudents | never> => {
        const req = await fetch(`/api/get-students/${page}`)
        const data: IGetStudents = await req.json();

        if(!req.ok) throw new Error(data.message || "Ошибка сервера")

        return data
    }

    const query = useQuery<IGetStudents>({
        queryKey: ['get-students'],
        queryFn: getStudents,
    })

    useEffect(() => {
        query.refetch()
 
        console.log(query.data?.chunks)
    }, [params, query])

    useEffect(() => {
       page && setParams({
            page
        })
    }, [page])


    return (
        <div id="database_page">
            <h1>База данных</h1>
            { !query.isLoading && !query.isError && query.data?.chunks &&
            <div id="list">
                {
                    query.data.chunks.map((student: Student) => 
                        <StudentItem data={student}/>
                    )
                }
            </div>
            }
            { query.isLoading && <Loading onCenter/> }
            { query.isError && <ErrorMessage onCenter>{query.error.message}</ErrorMessage> }
            {query.data?.pages && <PagesHrefs count={query.data?.pages || 1}/> }
        </div>
    )
}

export default DatabasePage
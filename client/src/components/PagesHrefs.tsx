import { FC } from "react";
import { Link } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../../store/store"
import { setPageState } from "../../store/main.slice";

interface Props {
    count: number,
}

const PagesHrefs: FC<Props> = ({ count }) => {
    const dispatch = useAppDispatch()
    const page = useAppSelector(state => state.main_slice.page_state)



    const getNumbers = () => {
        const links = []

        for(let i = 1; i <= count; i++) {
            links.push(i)
        }

        return links
    }
    
    const setPage = (page_number: number) => {
        dispatch(setPageState(page_number.toString()))
    }

    return (
        <div id="pages-hrefs">
            {
            getNumbers().map((num) => 
                <Link className={page === num.toString() ? 'active' : ''} key={num} to="#" onClick={() => setPage(num)}>{num}</Link>
            )
            }
        </div>
    )
}

export default PagesHrefs
import { FC } from "react";

interface Props {
    onCenter?: boolean
}

const Loading: FC<Props>= ({ onCenter }) => {
    return (
        <>
            <p style={onCenter ?  { textAlign: 'center', width: '100%' } : {}} className="loading">Загрузка...</p>
        </>
    )
}

export default Loading
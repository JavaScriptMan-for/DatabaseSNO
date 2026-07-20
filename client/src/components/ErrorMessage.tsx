import { FC, ReactNode } from "react";

interface Props {
    children: ReactNode,
    onCenter?: boolean
}

const ErrorMessage: FC<Props> = ({ children, onCenter }) => {
    return (
        <>
            <p style={onCenter ?  { textAlign: 'center', width: '100%' } : {}} className="error-message">{ children }</p>
        </>
    )
}

export default ErrorMessage
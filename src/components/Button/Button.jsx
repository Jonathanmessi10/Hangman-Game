import getButtonStyle from "./getButtonStyle";

function Button({ text, type="button" , styleType, onClickHander }) {

    return (
        <>
            <button
                type={type}
                onClick={onClickHander}
                className={`px-4 py-2 rounded-md mr-2 ${getButtonStyle(styleType)}`}
            >
                {text}
            </button>
        </>

    );
}



export default Button;
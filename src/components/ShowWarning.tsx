const ShowWarning = ({text}:{text:string}) => {
    return (
        <div className="flex flex-col justify-center items-center py-2 border-red-700 bg-red-300 text-red-900 border-2">
            <p>{text}</p>
        </div>
    );
}

export default ShowWarning;
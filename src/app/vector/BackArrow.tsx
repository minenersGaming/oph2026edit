const BackArrow = ({className}:{className:string}) => {
    return (
        <div>
            <svg className={className} xmlns="http://www.w3.org/2000/svg" width="41" height="41" viewBox="0 0 41 41" fill="none">
            <path d="M20.2777 1.10939C9.69135 1.10939 1.1094 9.69134 1.1094 20.2777C1.10939 30.8641 9.69135 39.446 20.2777 39.446C30.8641 39.446 39.446 30.8641 39.446 20.2777C39.446 9.69135 30.8641 1.10939 20.2777 1.10939Z" stroke="#354FB0" strokeWidth="2.21856" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10.694 20.2775L29.8623 20.2775M10.694 20.2775L18.3613 27.9448M10.694 20.2775L18.3613 12.6102" stroke="#354FB0" strokeWidth="2.21856" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        </div>
    );
}

export default BackArrow;
function Input({ variant = "gray" }) {

    const styles = {
        gray: 'bg-[#F9FBFF]',
        white: 'bg-white'
    }

    return (
        <>
            <div className="flex items-center relative">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5  absolute left-3 text-[#7E7E7E]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
                <input type="text" placeholder="Search" className={`pl-12 outline-none py-2 rounded-xl placeholder:text-[#B5B7C0] ${styles[variant]}`} />
            </div >
        </>
    )
}

export default Input
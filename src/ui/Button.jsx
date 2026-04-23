function Button({ btnTxt, variant = 'green' }) {

    const styles = {
        green: 'bg-[#16C09861] border border-[#00B087] text-[#00b087]',
        red: 'bg-[#FFC5C5] text-[#DF0404] border border-[#DF0404]'
    }

    return (
        <button className={`py-2 font-medium rounded ${styles[variant]}`}> {btnTxt}</button>
    )
}

export default Button
import setting from '../assets/setting.svg'
import dash from '../assets/dash.svg'
import product from '../assets/product.svg'
import customer from '../assets/customer.svg'
import income from '../assets/income.svg'
import promote from '../assets/promote.svg'
import help from '../assets/help.svg'

function Sidebar() {


    const data = [
        {
            img: product,
            text: 'Product',
        },
        {
            img: customer,
            text: 'Customers',
        },
        {
            img: income,
            text: 'Income',
        },
        {
            img: promote,
            text: 'Promote',
        },
        {
            img: help,
            text: 'Help',
        },
    ]

    return (
        <>
            <div className=' bg-white w-full max-w-[256px]'>
                <div className='flex items-center gap-2 text-[26px] font-semibold mx-2 mt-5'>
                    <img src={setting} alt="" />
                    <p>Dashboard</p>
                    <p className='font-normal text-[10px] text-[#838383]'>v.01</p>
                </div>

                <div className='flex flex-col gap-4 mt-10'>
                    <div className='flex gap-3  hover:bg-[#5932EA] text-[#9197B3] text-sm hover:text-white transition-all duration-150  mx-2 px-3 rounded-lg cursor-pointer py-2'>
                        <img src={dash} alt="" />
                        <p>Dashboard</p>
                    </div>

                    {
                        data.map((sidebar) => (
                            <div className='flex items-center justify-between hover:bg-[#5932EA] text-[#9197B3] text-sm hover:text-white transition-all duration-150  mx-2 px-3 rounded-lg cursor-pointer py-2'>
                                <div className='flex gap-3'>
                                    <img src={sidebar.img} alt="" />
                                    <p>{sidebar.text}</p>
                                </div>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                </svg>

                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default Sidebar
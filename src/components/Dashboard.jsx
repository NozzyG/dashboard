import dashboard from "../data/DashboardData"
import titles from "../data/titles"
import Button from "../ui/Button"
import Input from "../ui/Input"

function Dashboard() {

    const buttons = [
        {
            id: 1,
            btn: '1'
        },
        {
            id: 2,
            btn: '2'
        },
        {
            id: 3,
            btn: '3'
        },
        {
            id: 4,
            btn: '4'
        },
        {
            id: 5,
            btn: '...'
        },
        {
            id: 6,
            btn: '40'
        },
    ]


    return (
        <>
            <main className="px-12 py-10 bg-white rounded-[30px] w-full max-w-[968px] mb-16">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-[22px] font-semibold">All Customers</p>
                        <p className="text-sm text-[#16C098] font-normal">Active Members</p>
                    </div>
                    <div className="flex gap-3">
                        <Input variant='gray' />
                        <select className="cursor-pointer px-4 rounded-xl bg-[#f9fbff] text-[#b5b7c0] text-[12px]">
                            <option value="newest">Short by: Active</option>
                            <option value="latest">Inactive</option>
                        </select>
                    </div>
                </div>

                <div>

                    <div className="mt-10 border-b">
                        {
                            titles.map((text) => (
                                <div className="grid grid-cols-[150px_100px_150px_180px_120px_130px] my-10 text-sm">
                                    <p>{text.name}</p>
                                    <p>{text.company}</p>
                                    <p>{text.number}</p>
                                    <p>{text.email}</p>
                                    <p>{text.country}</p>
                                    <p>{text.text}</p>
                                </div>
                            ))
                        }
                    </div>
                    <div className="">
                        {
                            dashboard.map((text) => (
                                <div className="grid grid-cols-[150px_100px_150px_180px_120px_130px] border-b py-5 text-sm">
                                    <p>{text.name}</p>
                                    <p>{text.company}</p>
                                    <p>{text.number}</p>
                                    <p>{text.email}</p>
                                    <p>{text.country}</p>
                                    <Button btnTxt={text.btn} variant={text.btnStyle} />
                                </div>
                            ))

                        }
                    </div>

                    <div className="flex justify-between mt-6">
                        <p className="text-[#B5B7C0]">Showing data 1 to 8 of  256K entries</p>
                        <div className="flex gap-5">
                            {
                                buttons.map((button) => (
                                    <button className="cursor-pointer bg-[#F5F5F5] hover:text-white hover:bg-[#5932EA] transition-all duration-250 w-[25px] text-[#404B52] border border-[#EEEEEE] rounded">{button.btn}</button>
                                ))
                            }
                        </div>
                    </div>


                </div>
            </main>
        </>
    )
}

export default Dashboard
import Input from "../ui/Input"

function Navbar() {
    return (
        <>
            <div className="flex justify-between px-4 py-10">
                <p className="text-[24px] font-normal">Hello Evano 👋🏼,</p>
                <form>
                    <Input variant="white" />
                </form>
            </div>
        </>
    )
}

export default Navbar
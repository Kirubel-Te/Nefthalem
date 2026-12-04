import Image from "next/image"
// insert src the favicon image
const Header = () => {
    return(
        <div className="flex justify-between items-center p-4 bg-gray-800 text-white">
            <div>
                <Image src='next.svg' alt= "nefthalem choir logo" width={50} height={50} />
            </div>
            <div><h1>Nefthalem Choir</h1></div>
            <div>dark mode toggle</div>
        </div>
    )
}

export default Header
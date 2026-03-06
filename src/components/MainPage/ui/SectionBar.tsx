import First from "../../../assets/first.png";
import Second from "../../../assets/Second.png";
import Three from "../../../assets/three.png";
import Four from "../../../assets/Four.png";

export const SectionBar = () => {
    return (
        <div className="flex  flex-col items-center justify-center gap-4">
            <span className="text-4xl font-black text-gray-900 text-center">
                Trusted by thousands <br />
                of top DTC brands.
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <img src={First} alt="" className="w-45 h-45"/>
                <img src={Second} alt="" className="w-45 h-45"/>
                <img src={Three} alt="" className="w-45 h-45"/>
                <img src={Four} alt="" className="w-45 h-45"/>
            </div>
        </div>
    )
}
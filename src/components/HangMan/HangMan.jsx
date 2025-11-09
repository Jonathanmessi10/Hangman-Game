import level1 from "../../assets/images/level1.svg";
import level2 from "../../assets/images/level2.svg";
import level3 from "../../assets/images/level3.svg";
import level4 from "../../assets/images/level4.svg";
import level5 from "../../assets/images/level5.svg";
import level6 from "../../assets/images/level6.svg";
import level7 from "../../assets/images/level7.svg";
import level8 from "../../assets/images/level8.svg";

function HangMan({step}){

    const images = [level1, level2, level3, level4, level5, level6, level7, level8];
   
    return (
        <div className="w-[300px] h-[300px] ">
            <img src={step >= images.length ? images[images.length - 1] : images[step]}  alt="" />
        </div>
    );
}

export default HangMan;
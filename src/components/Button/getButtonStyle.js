function getButtonStyle(styleType) {
    const primaryButtonStyle = " bg-blue-500 border-black-500  hover:bg-blue-800 hover:border-black-800";
    const secondaryButtonStyle = "bg-red-500 border-orange-500 hover:bg-red-800 hover:border-orange-800";
    if (styleType === "primary") {
        return primaryButtonStyle;
    }
    else {
        return secondaryButtonStyle;
    }

}

export default getButtonStyle;
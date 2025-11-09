//Container Layer

import { useState } from "react";
import TextInputForm from "./TextInputForm";

function TextInputFormContainer({onSubmit}) {

    const [value, setValue] = useState('');
    const [inputType, setInputType] = useState('password')

    function handleFormSubmit(event) {
        event.preventDefault();
        onSubmit?.(value);
    }

    function handleTextInputChange(event) {
        setValue(event.target.value);
    }

    return(
        //Calling the presentation layer
        <TextInputForm
        handleFormSubmit={handleFormSubmit}
        handleTextInputChange={handleTextInputChange}
        value={value}
        inputType={inputType}
        setInputType={setInputType}
        />
    )


}

export default TextInputFormContainer;
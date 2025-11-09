//Presentation Layer

import TextInput from "../TextInput/TextInput";
import Button from "../Button/Button"

function TextInputForm({ handleFormSubmit, handleTextInputChange, value, inputType="text" , setInputType }) {

    return (
        <form className="flex items-end" onSubmit={handleFormSubmit}>
            <div className="mr-2 flex-1">
                <TextInput
                    label="Enter a word or Phrase"
                    type={inputType}
                    onChange={handleTextInputChange}
                    value={value}

                />
            </div>

            <div>
                <Button
                    styleType="Secondary"
                    text={inputType === "password" ? "Show" : "Hide"}
                    onClickHander={() => setInputType(inputType === "password" ? "text" : "password")}

                />
            </div>

            <div className="flex">
                <Button
                    text="OK"
                    type="submit"
                    styleType="primary"

                />
            </div>

        </form>
    )
}

export default TextInputForm;
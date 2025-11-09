function TextInput({ label, type = "text", value, onChange }) {

    return (
        <label className="block">
            {label && <span className="text-grey-700">{label}</span>} {/**this is called short circuting */}

            <input
                className="px-4 py-2 border border-grey-500 rounded-md w-full"
                onChange={onChange}
                type={type}
                placeholder={label}
                value={value}


            />

        </label>
    )
}
export default TextInput;
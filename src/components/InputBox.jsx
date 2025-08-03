export function InputBox(props) {
    return (
        <label className="input-style">
            <h3>{props.label}</h3>
            <input
                name={props.name}
                id={props.name}
                value={props.value}
                placeholder={props.placeholder}
                onChange={props.onChange}
            />
        </label>
    )
}
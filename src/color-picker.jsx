import {useState} from 'react';

function ColorPicker() {
    const [color, setColor] = useState("#FFFFFF");

    function handleColorChange(e) {
        setColor(e.target.value);

    }

    return (
        <div className="color-container">
            <h1>Color Picker</h1>
            <div className="color-picker" style={{background : color}}>
                <p>Selected Color : {color}</p>
            </div>
            <input type="color" value={color} onChange={handleColorChange}  />

        </div>

    )


}

export default ColorPicker;
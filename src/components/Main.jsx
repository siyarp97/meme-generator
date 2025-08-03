import {InputBox} from "./InputBox.jsx";
import React, {useEffect, useState} from "react";

export function Main() {

    const [memeData, setMemeData] = React.useState({
        "topText": "",
        "bottomText": "",
        "imgUrl": "https://i.imgflip.com/1bgw.jpg",
    })
    const [allMemes, setAllMemes] = useState([])

    useEffect(() => {
        fetch("http://api.imgflip.com/get_memes")
            .then(res => res.json())
            .then(data => setAllMemes(data))
    }, []);

    const getInputValue = (e) => {
        const {name, value} = e.target
        setMemeData(prevState => ({
            ...prevState,
            [name]: value
        }))

    }

    const getMeme = () => {
        const theData = allMemes.data.memes
        const randomMeme = Math.floor(Math.random() * theData.length)
        setMemeData(prev => ({
            ...prev,
            "imgUrl": theData[randomMeme].url
        }))

    }

    return (
        <main>
            <section>
                <form className="input-box">
                    <InputBox
                        label={"Top Text"}
                        placeholder={"One Does Not Simply"}
                        name={"topText"}
                        value={memeData.topText}
                        onChange={getInputValue}
                    />
                    <InputBox
                        label={"Bottom Text"}
                        placeholder={"Walk into Mordor"}
                        name={"bottomText"}
                        value={memeData.bottomText}
                        onChange={getInputValue}
                    />
                </form>
                <button onClick={getMeme}>Get a new meme image 🖼️</button>
            </section>
            <section>
                <div className="meme-img">
                    <img src={memeData.imgUrl} />
                    <div className="text-box">
                        <h3>{memeData.topText}</h3>
                        <h3>{memeData.bottomText}</h3>
                    </div>
                </div>
            </section>
        </main>
    )
}
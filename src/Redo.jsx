import { useState } from "react"

export default function Redo(){

    const [attention, setAttention] = useState(70);
    const [distraction, setDistraction] = useState(30);
    const [sleepiness, setSleepiness] = useState(40);
    const [turn, setTurn] = useState(0);
    const [log, setLog] = useState([]);

    function handleAction(actNm, att, dis, slp){
        setAttention(prev => prev + att);
        setDistraction(prev => prev + dis);
        setSleepiness(prev => prev + slp)
        setTurn(prev => prev + 1)
        setLog(prev => [...prev, `Turn ${turn}: ${actNm}`])
    }

    const buttonAction = [
        {
            actionName : "Scroll Instagram",
            effect : [-15,10,10]
        },
        {
            actionName : "Listen Seriously",
            effect : [ 15, -10, -5]
        },
        {
            actionName : "Talk to Friend",
            effect : [ -15, +20, 0]
        },
        {
            actionName : "Drink Water",
            effect : [ 5, -5, -15]
        },
        {
            actionName : "Fake Note Taking",
            effect : [ 10, -5, 0]
        },
    ]

    const renderLog = log.map((l, index) => <p key={index}>{l}</p>)
    const renderButton = buttonAction.map((b, index) => {
        return (
            <button key={index} onClick={() => handleAction(b.actionName,...b.effect)}>{b.actionName}</button>
        )
    })

    return(
        <div style={{margin: "40px"}}>
            <h1>🎯 Last Bench Survival</h1>
            <p><strong>Attention: </strong>{ attention }</p>
            <p><strong>Distraction: </strong>{ distraction }</p>
            <p><strong>Sleepiness: </strong>{ sleepiness }</p>
            <p>Turn: {turn}/10</p>

            { renderButton }

            <h2>Action Log</h2>
            {renderLog}
        </div>
    )
}
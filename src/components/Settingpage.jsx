import React, { useState, useEffect } from "react";
import styled from "styled-components";
const SetTimerCard = styled.div`
height:350px;
width:400px;
border-radius:20px;
background:blue;`

const SettingCard = styled.div`
height:500px;
width:600px;
justify-content: center;
background:black;
display:flex;
flex-direction:column;

align-items:center;`

const Header = styled.div`
display :flex;
flex-direction:row;
    justify-content: space-between;
    margin-left: 10px;
    margin-right: 10px;

background:pink;

`;
const Contianer = styled.div`
display:flex;
width:100%;
height:100%;
flex-direction:column;
    justify-content: center; 
gap:20px; `

const Sec = styled.div`
display:flex;
justify-content:center;
flex-direction:row;
align-items:center;
`;

const Min = styled.div`
display:flex;
justify-content:center;
flex-direction:row;
align-items:center;
`;
const ButtonsCards = styled.div`
display:flex;
justify-content:center;
gap:30px;
align-items:center;
`;
const EndCard=styled.div`
display:flex;
flex-direction:column;

`;
const TimerCard = styled.div`
height:350px;
width:400px;
border-radius:20px;
background:blue;
display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;`
    
const TimerClock = styled.div`
height:150px;
width:200px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 54px;
border-radius:50%;
border-color:skyblue;
background:white;`

const ButtonSectionCard = styled.div`
display: flex;
    gap: 20px;
    margin-top: 20px;
`;


function Settingpage() {
    const [buttonstate, updatestate] = useState(false);
    const [MinsTime, updateMinsTime] = useState('');
    const [SecsTime, updateSecsTime] = useState('');
    const [pause, setIsPaused]=useState(false)

    const SaveClickingFumction = (() => {
        updatestate(true);
        console.log(MinsTime, "Mins Selected")
        console.log(SecsTime, "SecsTime")
    });


    const ResetClickingFunction = () => {
        updateMinsTime('');
        updateSecsTime("");
    }


  const MinFunctionValue = (e) => {
    updateMinsTime(Number(e.target.value) || 0);
};

const SecFunctionValue = (e) => {
    updateSecsTime(Number(e.target.value) || 0);
};

useEffect(() => {
    if (!buttonstate) return;

    const interval = setInterval(() => {
        if (!pause) {
            TimerStartedFunction();
        }
    }, 1000);

    return () => clearInterval(interval);
}, [MinsTime, SecsTime, pause]);


    const TimerStartedFunction = () => {
setIsPaused(false)
        let mins = parseInt(MinsTime);
        let secs = parseInt(SecsTime);

        if (mins === 0 && secs === 0) {
            return;
        }

        if (secs === 0) {
            if (mins > 0) {
                updateMinsTime(mins - 1);
                updateSecsTime(59);
            }
        } else {
            updateSecsTime(secs - 1);
        }
    };


  

const PauseFunction = () => {
    setIsPaused((prev) => !prev);
};

    const ReSetPage = () => {
  
        updatestate(false)
               setIsPaused(false);
               updateMinsTime('');
               updateSecsTime('');

    }
    return (
        <>
            <SettingCard>
                {buttonstate ? <TimerCard>

                    <TimerClock>
                        {MinsTime}:
                        {/* {(MinsTime<=9)?"0"+MinsTime:MinsTime} */}
                     {SecsTime <= 9 ? "0" + Number(SecsTime) : SecsTime}

                       
                    </TimerClock>

                    {(Number(MinsTime) === 0 && Number(SecsTime) === 0)&& <EndCard>
                    <div style={{color:"red"}}>Time up !</div>
                    <div style={{color:"red"}}>
                       Great Job Take a break!</div></EndCard>
                    }

                    <ButtonSectionCard>
                        <button onClick={TimerStartedFunction}>Start</button>



                    <button onClick={PauseFunction}>
    {pause ? "Resume" : "Pause"}
</button>
                        <button onClick={ReSetPage}>Set Timer</button>
                    </ButtonSectionCard>






                </TimerCard> :
                    <SetTimerCard>
                        <Header>
                            <div>Set Timer</div>
                            <div>X</div>
                        </Header>
                        <Contianer>
                            <Min> <div>Minutes:</div>

                        <input
  type="number"
  value={MinsTime === 0 ? "" : MinsTime}
  onChange={MinFunctionValue}
  placeholder="0"
/>


                                {/* <p>{MinsTime}</p> */}
                            </Min>
                            <Sec>
                                <div>Seconds:</div>


                              <input
  type="number"
  value={SecsTime === 0 ? "" : SecsTime}
  onChange={SecFunctionValue}
  placeholder="0"
/>
                                {/* <p>{SecsTime}</p> */}

                            </Sec>

                            <ButtonsCards>
                                <button style={{ height: "30px", width: "50px" }} onClick={SaveClickingFumction}>Save</button>
                                <button style={{ height: "30px", width: "50px" }} onClick={ResetClickingFunction}>Reset</button>
                            </ButtonsCards>
                        </Contianer>
                    </SetTimerCard>
                }





            </SettingCard>
        </>
    )
}
export default Settingpage;
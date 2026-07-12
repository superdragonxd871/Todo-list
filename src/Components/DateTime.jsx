import React, { useState } from 'react'

const DateTime = () => {


    const [datentime, setDatentime] = useState("")

    // const check = new Date()
    // console.log(check)



    setInterval(() => {
        const nowDate = new Date().toLocaleDateString()
        const nowTime = new Date().toLocaleTimeString()
        setDatentime(`${nowDate}-${nowTime}`)
    }, 1000);


    return (
        <div className="text-center">
            <h1 className="text-white text-xl font-medium tracking-wider">
                {datentime}
            </h1>
        </div>
    )
}

export default DateTime

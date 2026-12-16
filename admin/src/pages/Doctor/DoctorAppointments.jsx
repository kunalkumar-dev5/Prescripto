
import { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'

const DoctorAppointments = () => {

    const { dToken, getAppointments } = useContext(DoctorContext)

    useEffect(() => {
        if (dToken) {
            getAppointments()
        }
    }, [dToken, getAppointments])

    return (
        <div>

        </div>
    )
}

export default DoctorAppointments

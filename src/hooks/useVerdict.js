import { useState, useEffect } from 'react'
import { getVerdict } from '../utils/cooked'
import { getHoursLeft } from '../utils/time'

export default function useVerdict({ exam, chapters, hoursPerChapter, panic }) {
  const [, setNow] = useState(Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(id)
  }, [])

  return getVerdict({ hoursLeft: getHoursLeft(exam.date), chapters, hoursPerChapter, panic })
}
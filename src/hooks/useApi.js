import { useState, useEffect } from 'react'
import axios from 'axios'

export function useApi(url) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    axios({
      method: 'GET',
      url: url,
      headers: { 'Content-Type': 'application/json' }
    })
      .then(function (response) {
        setData(response.data)
        setLoading(false)
      })
      .catch(function (err) {
        console.log(err)
        setError(err)
        setLoading(false)
      })
  }, [url])

  return { data, loading, error }
}

export function useSubscribe() {
  const [email, setEmail] = useState('')

  const subscribe = () => {
    let body = new FormData()
    body.append('email', email)

    axios({
      method: 'post',
      url: 'http://localhost:5000/subscribes',
      data: body,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    })
      .then(function (response) {
        console.log(response)
        alert('Subscribed!')
        setEmail('')
      })
      .catch(function (response) {
        console.log(response)
      })
  }

  return { email, setEmail, subscribe }
}



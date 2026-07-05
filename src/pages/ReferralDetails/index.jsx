import { useParams, Link } from 'react-router-dom'
import {useEffect, useState, useCallback} from 'react'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { getDashboardData } from '../../services/api'

import './index.css'

const ReferralDetails = () => {
  const { id } = useParams()

  const [referral, setReferral] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  const fetchReferral = useCallback(async () => {
    try {
      const response = await getDashboardData()
  
      const selectedReferral =
        response.data.referrals.find(
          eachItem => eachItem.id === Number(id),
        )
  
      setReferral(selectedReferral)
    } catch {
        setReferral(null)
    }
  
    setIsLoading(false)
  }, [id])
  

    useEffect(() => {
        fetchReferral()
    }, [fetchReferral])

  

  if (isLoading) {
    return <h1>Loading...</h1>
  }

  if (!referral) {
    return <h1>Referral not found</h1>
  }

  return (
    <>
      <Navbar />

      <div className="details-container">
        <Link to="/" className="back-link">
          ← Back to dashboard
        </Link>

        <h1>Referral Details</h1>

        <p className="details-text">
          Full information for this referral partner.
        </p>

        <div className="details-card">
          <div className="details-header">
            <h2>{referral.name}</h2>

            <span className="service-badge">
              {referral.serviceName}
            </span>
          </div>

          <hr />

          <div className="detail-row">
            <p>REFERRAL ID</p>
            <h3>{referral.id}</h3>
          </div>

          <div className="detail-row">
            <p>NAME</p>
            <h3>{referral.name}</h3>
          </div>

          <div className="detail-row">
            <p>SERVICE NAME</p>
            <h3>{referral.serviceName}</h3>
          </div>

          <div className="detail-row">
            <p>DATE</p>
            <h3>{referral.date}</h3>
          </div>

          <div className="detail-row">
            <p>PROFIT</p>
            <h3>${referral.profit.toLocaleString()}</h3>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default ReferralDetails
import {useEffect, useState, useCallback} from 'react'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

import {getDashboardData} from '../../services/api'

import './index.css'
import OverviewCard from '../../components/OverviewCard'
import ServiceSummary from '../../components/ServiceSummary'
import ShareReferral from '../../components/ShareReferral'
import ReferralTable from '../../components/ReferralTable'

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    metrics: [],
    serviceSummary: {},
    referral: {},
    referrals: [],
  })
  const [isLoading, setIsLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  const [searchInput, setSearchInput] = useState('')
  const [sortOrder, setSortOrder] = useState('desc')
  const [currentPage, setCurrentPage] = useState(1)

  const fetchDashboardData = useCallback(async () => {
    try {
      const response = await getDashboardData(
        searchInput,
        sortOrder,
      )
  
      setDashboardData(response.data)
    } catch (error) {
      setErrorMsg(error.message)
    }
  
    setIsLoading(false)
  }, [searchInput, sortOrder])

    useEffect(() => {
      fetchDashboardData()
    }, [fetchDashboardData])



  const ITEMS_PER_PAGE = 10

  

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE

  const referrals = dashboardData.referrals || []

  const totalPages = Math.ceil(
    referrals.length / ITEMS_PER_PAGE,
  )

  const paginatedReferrals = referrals.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  )

  if (isLoading) {
    return <h1>Loading...</h1>
  }

  if (errorMsg) {
    return <h1>{errorMsg}</h1>
  }

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <h1>Referral Dashboard</h1>

        <p className="dashboard-text">
          Track your referrals, earnings, and partner activity in one place.
        </p>

        <section className="dashboard-section">
          <h2>Overview</h2>

          <div className="overview-grid">
            {dashboardData.metrics.map(eachItem => (
              <OverviewCard
                key={eachItem.id}
                metric={eachItem}
              />
              ))}
          </div>
        </section>

        <section className="dashboard-section">
          <h2>Service Summary</h2>

          <ServiceSummary
            data={dashboardData.serviceSummary}
          />
        </section>

        <section className="dashboard-section">
          <ShareReferral
            data={dashboardData.referral}
          />
        </section>

        <section className="dashboard-section">
          <div className="table-header">
            <h2>All Referrals</h2>

            <div className="table-controls">
              <input
                type="search"
                placeholder="Name or service..."
                value={searchInput}
                onChange={event => {
                  setSearchInput(event.target.value)
                  setCurrentPage(1)
                }}
              />

              <select
                value={sortOrder}
                onChange={event => {
                  setSortOrder(event.target.value)
                  setCurrentPage(1)
                }}
              >
                <option value="desc">
                  Newest First
                </option>

                <option value="asc">
                  Oldest First
                </option>
              </select>
            </div>
          </div>

          <ReferralTable referrals={paginatedReferrals} />

          <p className="entries-text">
            Showing {startIndex + 1}–
            {Math.min(
              startIndex + ITEMS_PER_PAGE,
              dashboardData.totalEntries,
            )}{' '}
            of {dashboardData.totalEntries} entries
          </p>

          <div className="pagination">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Previous
            </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                className={
                  currentPage === index + 1
                    ? 'page-btn active-page'
                    : 'page-btn'
                }
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>
          </div>
        </section>
      </div>

      <Footer />
    </>
  )
}

export default Dashboard
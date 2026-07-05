import Cookies from 'js-cookie'
import {REFERRALS_API} from '../constants/apiUrls'

export const getDashboardData = async (
  search = '',
  sort = 'desc',
) => {
  const token = Cookies.get('jwt_token')

  let url = REFERRALS_API

  const params = new URLSearchParams()

  if (search) {
    params.append('search', search)
  }

  params.append('sort', sort)

  if (params.toString()) {
    url += `?${params.toString()}`
  }

  const options = {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }

  const response = await fetch(url, options)
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong')
  }

  return data
}
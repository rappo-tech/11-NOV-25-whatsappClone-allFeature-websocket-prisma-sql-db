 query search params url routing:- 

 same as dynamic url routing but its much easy no complex file strturce both have problem is both are gr8 doing2 work at 1 that is sedn the data and move to next page but problem is what if i want to sedn the whole array or object to next page thatswhere comes the next 3rd solution static fileName url routing and data saved in db in 1 page and data fetching in 2nd page

sedner:-router.push(`/front/createPost?userName=${userName}`)

reciver:-import { useSearchParams } from "next/navigation" export default function CreatePost() { const searchParams=useSearchParams() const userName=searchParams.get('userName')
}

releventFiles:-
front/getAllUsers
front/createUsers
front/srchPost
//4-Nov-2025-query-search-params-Url-routing-/createPost?user=xyz
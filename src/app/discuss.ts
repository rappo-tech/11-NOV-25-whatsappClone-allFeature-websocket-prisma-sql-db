/* 
getAllUser.tsx ===> getUser and  sedn userName to create
createPost.tsx===> receive UserName  and sedn to backend api
let send userName  from getALL.tsx  to createPost.tsx but using query
like this  /results?search_query=...
using query static url routing 
eralier  we were using dynamic routing like this need dynamic url:-
✅ 9. getOthersAllVdo       → /[userName]/page.tsx
✅ 10. getOthersOneVdo      → [userName]/watch/[videoId]/page.tsx

but its time to explare this shit lets fck 
before:-
<button onClick={()=>router.push(`/front/${userName}/singlePost/${elemnt.post}/`)}>veiw in details... </button>
then 
import { SinglePostType } from "./UISinglePost";
import UISinglePost from "./UISinglePost";

export  default async function  DataFetch({params}:{params:Promise<{userName:string,postName:string}>}) {
const {userName,postName}= await params
const response=await fetch(`http://localhost:3000/backend/getPostDetails`,{
method:"POST", 
headers:{'Content-Type':"application/json"}, 
body:JSON.stringify({userName,postName}), 
cache:"no-cache"
})
const singlePost :SinglePostType    =await response.json()
return <UISinglePost  userName={userName}  singlePost={singlePost}  />
}

now usig query just tell me sedning and reciveng the userName part 
rest i will  write it on my own  i m using next ts 

--------------------------------------------------------------
apps url routing strcture :- 

1st make this:- getAllUsers.tsx==>5.srchPost.tsx==>2.getOtherAllPosts.tsx===>3.getOtherOnePost.tsx
static fileName url==>useSearchParams query url routing==>dynamic url routing 
1.x/explore
2.x/search?q=jacob%20singh&src=typed_query
3.x/jacobSingh

1.getAllUsers.tsx==>2.getOtherOnePost.tsx
getAllUsers.tsx==>3.srchPost.tsx==>4.getOtherAllPosts.tsx==>getOtherOnePost.tsx
getAllUsers.tsx==>5.createPost.tsx
6.getOwnUserPosts.tsx===>7.editPost.tsx==>8.deletePost.tsx 

dynamic url routing:-2,4,6,7,
query srch params url routing:-3,5
static fileName url routing:-1,8



*/
















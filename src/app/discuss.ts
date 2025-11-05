/*
-----------------------------------------------------------------------------
apps url routing strcture flow  :- 
1.static url ==>dynamic url===>query srch params url==>
2.static url==>query srch params url==>dynamic url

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

----------------------------------------------------------------------
getAllUsers/page.tsx
getOtherAllPost/page.tsx,uiAllPOst.tsx
getOtherSinglePost/page.tsx,uiSinglePost.tsx
createPost/page.tsx
srchPost/page.tsx 




*/
















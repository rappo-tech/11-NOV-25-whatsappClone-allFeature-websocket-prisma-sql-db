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


relevent files:-
1.front/getAllUsers/page.tsx
2.front/[userName]/page.tsx/UIAllPosts.tsx
3.front/[userName]/page.tsx/UIAllPOsts.tsx/[postName]/page.tsx/UIAllPosts.tsx
4.front/srchPost/page.tsx

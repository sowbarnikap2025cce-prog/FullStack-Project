import {isValidUser,findUserById} from "../Server"
export function isValidUser(userList,id){
    return userList.find(user=>user.id===Number(id))
}
export function findUserById(userList,id){
    return userList.find(user=>user.id===Number(id))
}
describe("User Utility Functions",()=>{
test("should return true for valid user",()=>{
        const result =isValidUser({
            name:"Sowbarnika",
            email:"Sowbarnika@gamil.com"
        });
        expect(result).toBe(true);
    });



})

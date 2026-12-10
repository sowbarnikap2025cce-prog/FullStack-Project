import { isValidUser, findUserById } from '../userutils.js'

describe("User Utility Functions", () => {

    test("should return true for valid user", () => {

        const userList = [
            {
                id: 1,
                name: "KaruIllan",
                email: "KaruIllan@gmail.com"
            }
        ]

        const result = isValidUser(userList, 1)

        expect(result).toBe(true)
    })

    test("should find user by ID", () => {

        const userList = [
            {
                id: 1,
                name: "Sowbarnika",
                email: "Sowbarnika@gmail.com"
            }
        ]

        const result = findUserById(userList, 1)

        expect(result.name).toBe("Sowbarnika")
    })

})

//usertest

export class APIUtils {

    async Login({ request }) {
        const loginResponse = await request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", {
            data: {
                email: "Boopalan@gmail.com",
                password: "Boopalan@231996",
            },
            body: {
                "content-type": "application/json"
            }
        })
        const loginResponseJson = await loginResponse.json();
        const token = await loginResponseJson.token;
        return token;
    }
    async bookEvent({ request }) {
        const token = await this.Login({ request });
        const bookEventResponse = await request.post("https://api.eventhub.rahulshettyacademy.com/api/bookings", {
            data: {
                customerEmail: "mvsrayan1@gmail.com",
                customerName: "SubburayanVelusamy",
                customerPhone: "8072129977",
                eventId: 284,
                quantity: 1
            },
            headers: {
                "content-type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        })
        const bookEventJson = await bookEventResponse.json();
        const bookDetailsAPI = [bookEventJson.data.bookingRef, bookEventJson.data.quantity,
        bookEventJson.data.totalPrice, bookEventJson.data.event.title];
        return bookDetailsAPI;
    }
}